import{R as e}from"./iframe-CnoVd_8e.js";import{R as a}from"./zIndexSlice-Zsyf6swR.js";import{C as p}from"./ComposedChart-BD3sdjm5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bng92OLr.js";import{X as f}from"./XAxis-CY_C3YBd.js";import{Y as l}from"./YAxis-jpFlTFqg.js";import{L as d}from"./Line-CJdCGILq.js";import{R as h}from"./ReferenceLine-CI2buMui.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./RechartsWrapper-CrBt6PjW.js";import"./axisSelectors-DGvmxJ2s.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./CartesianAxis-u5isw9DY.js";import"./tags-1ets24TJ.js";import"./Layer-CqI3KvzE.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./Label-POoquyfE.js";import"./types-BgHvzLmR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CwToZ1LO.js";import"./step-BSTon0M6.js";import"./path-BBMZd4YL.js";import"./useAnimationId-3kdzpKml.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./ActivePoints-B72EnQq9.js";import"./Dot-BXU5_du2.js";import"./Symbols-ytnZ4V5N.js";import"./symbol-BuqHi4oJ.js";import"./activeStyles-BesdWYZG.js";import"./ErrorBarContext-B66qZHVD.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./useIsDotOffScreen-C4pT0uZB.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./useEffectiveDataKey-G4F1w6ib.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
