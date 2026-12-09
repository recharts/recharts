import{R as e}from"./iframe-yFxndowK.js";import{R as a}from"./zIndexSlice-BBIWN-GI.js";import{C as p}from"./ComposedChart-O2qiSKL6.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CIAT-lMj.js";import{X as f}from"./XAxis-Bu-3v3cL.js";import{Y as l}from"./YAxis-CT_KQe7-.js";import{L as d}from"./Line-PS1UeKrJ.js";import{R as h}from"./ReferenceLine-wiIGbUUK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./RechartsWrapper-COlhSi04.js";import"./axisSelectors-4hDmUW9A.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./CartesianAxis-C4loAsQ6.js";import"./Layer-IjQ2Gg7z.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./Label-uHM-iDtn.js";import"./types-DfM4SGLD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-Bs8RKCAO.js";import"./Curve-gd6n7raO.js";import"./step-D7nps890.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CdBniuIs.js";import"./dataEntryStyles-BnmJifg4.js";import"./ActivePoints-Dchhf8TC.js";import"./Dot-8xECrmlG.js";import"./activeStyles-DWrYPpWR.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./ErrorBarContext-CqT2yI1P.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
