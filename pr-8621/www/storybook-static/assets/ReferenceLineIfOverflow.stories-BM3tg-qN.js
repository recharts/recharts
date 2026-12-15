import{R as e}from"./iframe-waYstEXg.js";import{R as a}from"./zIndexSlice-Cg7RkfjY.js";import{C as p}from"./ComposedChart-CXvyFLtc.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-COal0mbD.js";import{X as f}from"./XAxis-C6EQQslI.js";import{Y as l}from"./YAxis-D8rOr60v.js";import{L as d}from"./Line-DYBMxjQF.js";import{R as h}from"./ReferenceLine-ChJqu-tC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGtBEcc2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BQbhknH3.js";import"./index-B4b51wDW.js";import"./index-Be8TkfKk.js";import"./RechartsWrapper-B1cRRYq5.js";import"./axisSelectors-EtV1gDv4.js";import"./polarAxisSelectors-dFKw_FJs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DSYReN4Z.js";import"./index-CITzaAdH.js";import"./renderedTicksSlice-DBLOL_G6.js";import"./index-D48AMY0a.js";import"./fillDefinitions-z8Qkkta7.js";import"./CartesianChart-Do2D8CEs.js";import"./chartDataContext-BG2tlQEF.js";import"./CategoricalChart-Bu5QJiZ2.js";import"./CartesianAxis-Cv4OadU-.js";import"./tags-1ets24TJ.js";import"./Layer-kSCIXuZ-.js";import"./Text-CAO28t_v.js";import"./ZIndexLayer-fcorl5lK.js";import"./Label-hZTMP7Mq.js";import"./types-Cx17Dba3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C6uwgQyS.js";import"./Curve-BwrDRDHF.js";import"./step-BK_psWeP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DeOBBF48.js";import"./dataEntryStyles-CHyEIxDG.js";import"./ActivePoints-Bacagvu1.js";import"./Dot-ERLpMv1_.js";import"./activeStyles-BYEnSOKt.js";import"./Symbols-darAED-G.js";import"./symbol-XwuXsJx8.js";import"./ErrorBarContext-BZiLkHlI.js";import"./SetGraphicalItem-CaKiSH4X.js";import"./ActiveShapeUtils-CO0Xit8Z.js";import"./useEffectiveDataKey-BIU0XAep.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
