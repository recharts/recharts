import{R as e}from"./iframe-xDBaokCP.js";import{R as a}from"./zIndexSlice-BrM1mO7F.js";import{C as p}from"./ComposedChart-CIErSCPf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-50J1DzrB.js";import{X as f}from"./XAxis-DIameJdd.js";import{Y as l}from"./YAxis-BtnD0pdr.js";import{L as d}from"./Line-CislrlHb.js";import{R as h}from"./ReferenceLine-B1GzsCmL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-8__2qJ7N.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BxZuSM33.js";import"./index-CSPAqILl.js";import"./index-lLFH5vYP.js";import"./RechartsWrapper-CFQwLCoz.js";import"./axisSelectors-DFwpXvWA.js";import"./polarAxisSelectors-y5vIoozE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Umeuj8ys.js";import"./index-DUsveqUC.js";import"./index-B_Drr7Vk.js";import"./renderedTicksSlice-B5Qmdeme.js";import"./index-JA2y0-tk.js";import"./fillDefinitions-BVY1iMGE.js";import"./CartesianChart-DzXrqEz9.js";import"./chartDataContext-CYrRpDaa.js";import"./CategoricalChart-DYCc_6a4.js";import"./CartesianAxis-CTzruFJP.js";import"./Layer-Dm7-BIr7.js";import"./Text-CBcnwdOV.js";import"./ZIndexLayer-Dp1AD7sx.js";import"./Label-BDkBpRjV.js";import"./types-CwYUXJcI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DQwZp6rz.js";import"./Curve-BMA4wWe-.js";import"./step-BqY7N9BB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C3uV5GXl.js";import"./useAnimationId-CYcau3ig.js";import"./dataEntryStyles-BnI4doyJ.js";import"./ActivePoints-BDnieeeA.js";import"./Dot-J4eYK64f.js";import"./activeStyles-D8FynWSc.js";import"./Symbols-x4-MlYZ7.js";import"./symbol-DaWlGG8K.js";import"./ErrorBarContext-83UWue5C.js";import"./SetGraphicalItem-D_xU8PyW.js";import"./ActiveShapeUtils-ktgdE7WL.js";import"./useEffectiveDataKey-DxiYPFkw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
