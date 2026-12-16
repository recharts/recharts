import{R as e}from"./iframe-B-uF-wJx.js";import{R as m}from"./zIndexSlice-BEpRwGy4.js";import{C as s}from"./ComposedChart-CyGiR2dA.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DV6Cwjh4.js";import{X as f}from"./XAxis-Cu_Xva_M.js";import{Y as l}from"./YAxis-BtPoWC3U.js";import{R as d}from"./ReferenceDot-p7HCQFws.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./RechartsWrapper-DcXV51UA.js";import"./axisSelectors-R98-G32A.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./Layer-gwH-5kN2.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./Label-2MAp4-QO.js";import"./types-BkQw3Fdx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-CQCjlsiE.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
