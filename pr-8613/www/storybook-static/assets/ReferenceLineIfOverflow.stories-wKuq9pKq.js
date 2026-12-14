import{R as e}from"./iframe-B4VaDLo7.js";import{R as a}from"./zIndexSlice-Bazk8ZMh.js";import{C as p}from"./ComposedChart-B7SQrXoG.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B7L89um6.js";import{X as f}from"./XAxis--b8Ez9nY.js";import{Y as l}from"./YAxis-D_H5RAR_.js";import{L as d}from"./Line-Cq-tBg75.js";import{R as h}from"./ReferenceLine-D23tw4YC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6Hri0rmP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-6WEJQ0Ak.js";import"./index-DFNh3km4.js";import"./index-Cmv5wrmC.js";import"./RechartsWrapper-6gobJBhS.js";import"./axisSelectors-Df4OKw-z.js";import"./polarAxisSelectors-DVrhcgKF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHToGO6S.js";import"./index-p-9XVVvU.js";import"./renderedTicksSlice-B-5rRkbA.js";import"./index-CtlU75i6.js";import"./fillDefinitions-DmLcJXof.js";import"./CartesianChart-BCrTHizp.js";import"./chartDataContext-iHVBmXM2.js";import"./CategoricalChart-wla3esYU.js";import"./CartesianAxis-DNvPG37n.js";import"./tags-1ets24TJ.js";import"./Layer-CqRf6enH.js";import"./Text-DpXmF8v7.js";import"./ZIndexLayer-_yh5gUIz.js";import"./Label-B6aV7KtY.js";import"./types-NHnJbH7d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DTRGEJq0.js";import"./Curve-h_weDfID.js";import"./step-DQesIPKW.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BFssd95Z.js";import"./dataEntryStyles-CZ505khy.js";import"./ActivePoints-CNNnsTgJ.js";import"./Dot-Ddl7hJLu.js";import"./activeStyles-cMcUsuRo.js";import"./Symbols-cNvqKZpS.js";import"./symbol-CmDu2cpo.js";import"./ErrorBarContext-Dh3KFoxM.js";import"./SetGraphicalItem-CV67XRAC.js";import"./ActiveShapeUtils-DfxMDZs-.js";import"./useEffectiveDataKey-AecVoexH.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
