import{R as e}from"./iframe-NKnUPUei.js";import{R as m}from"./zIndexSlice-CFgbRenr.js";import{C as s}from"./ComposedChart-CEgmjhfI.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BY5wqxe0.js";import{X as f}from"./XAxis-DFFXpHoI.js";import{Y as l}from"./YAxis-CRt90hVp.js";import{R as d}from"./ReferenceDot-BSyzdLCk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./RechartsWrapper-WeGSjJiF.js";import"./axisSelectors-LxwumFks.js";import"./polarAxisSelectors-CRge828i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DaR7Rb5F.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./CartesianAxis-CqFAjo5M.js";import"./Layer-ByHTmY5Q.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./Label-BGsqUgGl.js";import"./types-DAW8AK5r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-BWhB1Xvb.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
