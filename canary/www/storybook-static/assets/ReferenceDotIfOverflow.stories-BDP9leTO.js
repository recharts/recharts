import{R as e}from"./iframe-_edrTKo7.js";import{R as m}from"./zIndexSlice-CY3VzQSB.js";import{C as s}from"./ComposedChart-YTq9XGV_.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BWKX9rjc.js";import{X as f}from"./XAxis-BzyJJJcB.js";import{Y as l}from"./YAxis-DevdFCaj.js";import{R as d}from"./ReferenceDot-CH2ELLFm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D5wU5R1X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DG8fPjoI.js";import"./index-CzOP-yrG.js";import"./index-SVtwDsGa.js";import"./RechartsWrapper-CWOoipnq.js";import"./axisSelectors-hL14Rc6a.js";import"./polarAxisSelectors-DX0nC5Da.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CUcZ0OFm.js";import"./index-BiI984_a.js";import"./index-BSkVJan1.js";import"./renderedTicksSlice-Bgkkj0Eo.js";import"./index-DH32WBOU.js";import"./fillDefinitions-CqZrwjM2.js";import"./CartesianChart-BhARzeBg.js";import"./chartDataContext-DkP3BqKL.js";import"./CategoricalChart-V8psX928.js";import"./CartesianAxis-DdUgF-Fs.js";import"./Layer-DjLdTxe5.js";import"./Text-BVXPpqb-.js";import"./ZIndexLayer-DrZ_hTPq.js";import"./Label-C3gg6IX0.js";import"./types-CmeI-AS8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-DwvdcTfe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
