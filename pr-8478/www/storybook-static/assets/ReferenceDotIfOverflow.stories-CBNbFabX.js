import{R as e}from"./iframe-ChkOjVo1.js";import{R as m}from"./zIndexSlice-B5qPy-HU.js";import{C as s}from"./ComposedChart-BlvBSE1b.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DosfC7so.js";import{X as f}from"./XAxis-CnYqOYu4.js";import{Y as l}from"./YAxis-bie8czvr.js";import{R as d}from"./ReferenceDot-ChaOega6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca3O8AjA.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BAIYnOg6.js";import"./index-DPDj6d14.js";import"./index-H0NdMV2N.js";import"./RechartsWrapper-BZvmXymE.js";import"./axisSelectors-CZ-kxmSp.js";import"./polarAxisSelectors-BGlbFgQC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bet9mRpx.js";import"./index-Bqt61pMX.js";import"./index-DnEmlp4P.js";import"./renderedTicksSlice-CtxvbLR8.js";import"./index-CgkFDrKP.js";import"./fillDefinitions-CzowOK6Z.js";import"./CartesianChart-CAa7cVUP.js";import"./chartDataContext-CxJv8uUQ.js";import"./CategoricalChart-B6d7mTJM.js";import"./CartesianAxis-B843MIDA.js";import"./Layer-B8osybbB.js";import"./Text-C9Up6lBM.js";import"./ZIndexLayer-DvDVjHuZ.js";import"./Label-qTcsspJg.js";import"./types-D9-Ld5Gu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-DBLbWSLf.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
