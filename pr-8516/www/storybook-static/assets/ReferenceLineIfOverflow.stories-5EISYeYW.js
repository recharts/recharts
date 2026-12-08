import{R as e}from"./iframe-DuznBmXJ.js";import{R as a}from"./zIndexSlice-B-VWaANw.js";import{C as p}from"./ComposedChart-RcifMlrl.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CV1qAhe7.js";import{X as f}from"./XAxis-B4EWql2F.js";import{Y as l}from"./YAxis-CelIgwHj.js";import{L as d}from"./Line-CJuIW4mn.js";import{R as h}from"./ReferenceLine-DAAznVXw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./RechartsWrapper-C3GwGo3I.js";import"./axisSelectors-budk_OOT.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bt6_Dju8.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./CartesianAxis-DPUPk0N8.js";import"./Layer-CzUgFq5Z.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./Label-ReAE7ceX.js";import"./types-DFQDuy-C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BcjN-XXZ.js";import"./Curve-C6NOWXmM.js";import"./step-D_-2enQl.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./useAnimationId-BTUCrktk.js";import"./dataEntryStyles-DuJMscG2.js";import"./ActivePoints-BUqKyT8q.js";import"./Dot-CFW_ly3O.js";import"./activeStyles-Dn_EGORr.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./ErrorBarContext-u4EHRW61.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./useEffectiveDataKey-CRNkNcSV.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
