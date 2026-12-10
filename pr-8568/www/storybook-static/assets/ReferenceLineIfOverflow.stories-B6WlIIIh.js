import{R as e}from"./iframe-Cd3IroW9.js";import{R as a}from"./zIndexSlice-OZxzAI_J.js";import{C as p}from"./ComposedChart-fylfHklR.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BpfuJIHO.js";import{X as f}from"./XAxis-DHbE7yYL.js";import{Y as l}from"./YAxis-DtR5Nbwm.js";import{L as d}from"./Line-CkEcbMTV.js";import{R as h}from"./ReferenceLine-D5wX-poD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./RechartsWrapper-DaX_7MM9.js";import"./axisSelectors-u_sVkHV_.js";import"./polarAxisSelectors-g-1zm_33.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dt8EMGkE.js";import"./index-DZxnSg28.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./CartesianAxis--kyVUkLs.js";import"./tags-1ets24TJ.js";import"./Layer-DamsfFTk.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./Label-Cug3oAzD.js";import"./types-C8Y1cOWE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DaJ6kJd8.js";import"./Curve-BQLeCiFH.js";import"./step-Bs9WPUpt.js";import"./path-BBMZd4YL.js";import"./useAnimationId-7Vq5ZJlr.js";import"./dataEntryStyles-CRFM24Zt.js";import"./ActivePoints-GT-v0H2V.js";import"./Dot-CzR2eqHT.js";import"./activeStyles-BFEJh4cd.js";import"./Symbols-yKhT1X01.js";import"./symbol-Ae2PjjvW.js";import"./ErrorBarContext-BLltJtYD.js";import"./SetGraphicalItem-fm-Wa8PA.js";import"./ActiveShapeUtils-C1FUChjw.js";import"./useEffectiveDataKey-CQFZ5wVa.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
