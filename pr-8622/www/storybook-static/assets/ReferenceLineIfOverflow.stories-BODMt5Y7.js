import{R as e}from"./iframe-DX1C031P.js";import{R as a}from"./zIndexSlice-ClgxFEjK.js";import{C as p}from"./ComposedChart-CHoQxLTv.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Y1GhtlQW.js";import{X as f}from"./XAxis-CkU9QqiF.js";import{Y as l}from"./YAxis-BwW2KKfZ.js";import{L as d}from"./Line-IF5I0TuD.js";import{R as h}from"./ReferenceLine-DpWuinnP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Do2sCwWs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C6eERoWM.js";import"./index-CEKXG0_t.js";import"./index-eMfV3nUA.js";import"./RechartsWrapper-BUMEj2zl.js";import"./axisSelectors-CEI7oiQA.js";import"./polarAxisSelectors-DlE1RMO-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3l5KI9z8.js";import"./index-74kwM8Uf.js";import"./renderedTicksSlice-DmjfKYNA.js";import"./index-D2aMILWy.js";import"./fillDefinitions-BJIVAvqa.js";import"./CartesianChart-DLJKxMgv.js";import"./chartDataContext-DeBPoQjo.js";import"./CategoricalChart-DKvmrdoN.js";import"./CartesianAxis-jgzAUQDk.js";import"./tags-1ets24TJ.js";import"./Layer-DyYN9Jbv.js";import"./Text-Dhkt1ePX.js";import"./ZIndexLayer-Gqzmj7X0.js";import"./Label-D5jcQE2Y.js";import"./types-CoAU7pAj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-D0LAEcsi.js";import"./Curve-CPyclN1-.js";import"./step-BKIP4o3w.js";import"./path-BBMZd4YL.js";import"./useAnimationId-QzzsaYWI.js";import"./dataEntryStyles-BDo1UwOH.js";import"./ActivePoints-CaWuJbIJ.js";import"./Dot-SQ5C3fcx.js";import"./activeStyles-Cmjd_HAr.js";import"./Symbols-CVz-ojDl.js";import"./symbol-BB_di9zJ.js";import"./ErrorBarContext-BWOaqxHI.js";import"./SetGraphicalItem-vc6bJ_l3.js";import"./ActiveShapeUtils-D-IGAWqu.js";import"./useEffectiveDataKey-D4Uk7g0U.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
