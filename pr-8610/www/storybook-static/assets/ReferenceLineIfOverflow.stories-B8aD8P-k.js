import{R as e}from"./iframe-BQKUQBRr.js";import{R as a}from"./zIndexSlice-cgrxxEE0.js";import{C as p}from"./ComposedChart-CXr8rJ8c.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-eVsO8iAB.js";import{X as f}from"./XAxis-BWHRPopI.js";import{Y as l}from"./YAxis-BEAvMFwu.js";import{L as d}from"./Line-DUXHTlBq.js";import{R as h}from"./ReferenceLine-CA2tuu8J.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DnGLZXk8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dhl7-g4R.js";import"./index-D-AWhft_.js";import"./index-D0tiVMZS.js";import"./RechartsWrapper-CLL0bacI.js";import"./axisSelectors-Cs0RZMpP.js";import"./polarAxisSelectors-CdhMHOgg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DTvAmmd9.js";import"./index-DxEYA_dZ.js";import"./renderedTicksSlice-Dw7HEx0w.js";import"./index-CGOnF6t6.js";import"./fillDefinitions-BLuGGfHc.js";import"./CartesianChart-BL2-bj8Z.js";import"./chartDataContext-BPrQEp6M.js";import"./CategoricalChart-qSsJZGDs.js";import"./CartesianAxis-B_AwBNdk.js";import"./tags-1ets24TJ.js";import"./Layer-7eIAYeNB.js";import"./Text-D0qaqy31.js";import"./ZIndexLayer-BVFRCDop.js";import"./Label-9xj3NMQq.js";import"./types-PmyWxycK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BZGobZ4f.js";import"./Curve-CdkFaOey.js";import"./step-B0SOC6W9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Y4BAcTu2.js";import"./dataEntryStyles-wY4UcvXh.js";import"./ActivePoints-DOkltuuW.js";import"./Dot-CDYRYjJG.js";import"./activeStyles-BKT1e8hi.js";import"./Symbols-BW1POkEF.js";import"./symbol-N0nbrJGg.js";import"./ErrorBarContext-CyssqYyv.js";import"./SetGraphicalItem-CCk5tv3-.js";import"./ActiveShapeUtils-BYrUODOI.js";import"./useEffectiveDataKey-DLEX0Y9K.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
