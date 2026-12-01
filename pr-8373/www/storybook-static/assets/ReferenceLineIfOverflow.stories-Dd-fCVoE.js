import{R as e}from"./iframe-YL_PP-H5.js";import{R as a}from"./zIndexSlice-o_Jl1Ctz.js";import{C as p}from"./ComposedChart-DofSlwCY.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CBwZCoLe.js";import{X as f}from"./XAxis-BxH3TZtJ.js";import{Y as l}from"./YAxis-DUkidt5Z.js";import{L as d}from"./Line-DOdieeyD.js";import{R as h}from"./ReferenceLine-CCW0uFT8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0tSW02r.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DNbf2XK8.js";import"./index-CjpWKSVx.js";import"./index-D6wf5sSY.js";import"./RechartsWrapper-BOOiVFMR.js";import"./axisSelectors-Dw_Mz6Hu.js";import"./polarAxisSelectors-D02YtfXO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJbSUCWJ.js";import"./index-Dbh-3tEP.js";import"./index-BNsGIccR.js";import"./renderedTicksSlice-CPkPmtwf.js";import"./index-oIggyM64.js";import"./fillDefinitions-DaFeBWfD.js";import"./CartesianChart-Bp-JkeVK.js";import"./chartDataContext-DQuQmbIQ.js";import"./CategoricalChart-CsCSFqJf.js";import"./CartesianAxis-C4l7UGlq.js";import"./Layer-A6O24vVi.js";import"./Text-DpYX2Y7U.js";import"./ZIndexLayer-GPN48Rn9.js";import"./Label-CG-lSyxE.js";import"./types-BFtAwCKs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-B05c-6Xy.js";import"./Curve-CpaufJAs.js";import"./step-CEd-fObd.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CjB_oD6F.js";import"./dataEntryStyles-htO4cNd7.js";import"./ActivePoints-EAka79GY.js";import"./Dot-8PDsIlUS.js";import"./activeStyles-CwMfwsK0.js";import"./useAnimationId-JZiSQk5y.js";import"./Symbols-CS6I9NHa.js";import"./symbol-BxcplN43.js";import"./ErrorBarContext-mm8RkKec.js";import"./SetGraphicalItem-DoVSHjTh.js";import"./ActiveShapeUtils-Cp55-W_J.js";import"./useEffectiveDataKey-DNdBFgb_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ye as __namedExportsOrder,ve as default};
