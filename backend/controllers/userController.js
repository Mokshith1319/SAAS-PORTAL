const User = require('../models/User');
const Subscription = require('../models/Subscription');
const Invoice = require('../models/Invoice');
const Plan = require('../models/Plan');
const PDFDocument = require('pdfkit');

exports.getMyPlan = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'subscription',
      populate: { path: 'plan' }
    });
    res.json(user.subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBillingHistory = async (req, res) => {
  try {
    const invoices = await Invoice.find({ user: req.user._id }).populate('subscription').sort('-date');
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.upgradePlan = async (req, res) => {
  const { planId } = req.body;
  try {
    const plan = await Plan.findById(planId);
    if (!plan) return res.status(404).json({ message: 'Plan not found' });

    let subscription = await Subscription.findOne({ user: req.user._id });
    if (subscription) {
      subscription.plan = planId;
      subscription.startDate = Date.now();
      await subscription.save();
    } else {
      subscription = await Subscription.create({
        user: req.user._id,
        plan: planId,
        status: 'active'
      });
      await User.findByIdAndUpdate(req.user._id, { subscription: subscription._id });
    }

    // Mock an invoice
    await Invoice.create({
      user: req.user._id,
      subscription: subscription._id,
      amount: plan.price,
      status: 'paid'
    });

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.downloadInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, user: req.user._id }).populate({
      path: 'subscription',
      populate: { path: 'plan' }
    });
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    const doc = new PDFDocument();
    
    res.setHeader('Content-disposition', 'attachment; filename="' + `invoice_${invoice._id}.pdf` + '"');
    res.setHeader('Content-type', 'application/pdf');

    doc.pipe(res);

    doc.fontSize(25).text('Invoice', { align: 'center' });
    doc.moveDown();
    doc.fontSize(16).text(`Invoice ID: ${invoice._id}`);
    doc.text(`Date: ${invoice.date.toDateString()}`);
    doc.text(`Status: ${invoice.status.toUpperCase()}`);
    doc.moveDown();
    if(invoice.subscription && invoice.subscription.plan) {
       doc.text(`Plan: ${invoice.subscription.plan.name}`);
    }
    doc.text(`Amount Paid: $${invoice.amount}`);
    
    doc.end();

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
