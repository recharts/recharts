import{R as e}from"./iframe-YO__gFVG.js";import{R as a}from"./zIndexSlice-Cf9o9RAU.js";import{C as p}from"./ComposedChart-BCg6gsNZ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CG6Ta1Ku.js";import{X as f}from"./XAxis-DwN_bcXv.js";import{Y as l}from"./YAxis-Du29HPWx.js";import{L as d}from"./Line-BNA13sWn.js";import{R as h}from"./ReferenceLine-BlUA5SKz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClaMuBpj.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bvw5gtqz.js";import"./index-DD0anKWK.js";import"./index-TwnMK0gz.js";import"./RechartsWrapper-DUYR-BE2.js";import"./axisSelectors-Cc8JJNDw.js";import"./polarAxisSelectors-C-Q1yNoD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D_xLVi33.js";import"./index-BzyuUfxA.js";import"./index-BlnV6Iw4.js";import"./renderedTicksSlice-DEevquxd.js";import"./index-BnvLAkiZ.js";import"./fillDefinitions-CTfJjxO_.js";import"./CartesianChart-BGnhN9MA.js";import"./chartDataContext-D66cWnFo.js";import"./CategoricalChart-MFZ5Dl1v.js";import"./CartesianAxis-B47BEavE.js";import"./Layer-Dk1VAaha.js";import"./Text-BD2HJFbk.js";import"./ZIndexLayer-BdYpuVK7.js";import"./Label-DplVvtsd.js";import"./types-uFHLFRBi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-W0S5wHqz.js";import"./Curve-BZXDVOsg.js";import"./step-B9RlbKJ5.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BIG_wKsG.js";import"./ActivePoints-1YkbvJOl.js";import"./Dot-C1C3rgwZ.js";import"./activeStyles-BaMV93K9.js";import"./useAnimationId-CpHsVcYn.js";import"./Symbols-BwidfYja.js";import"./symbol-DB6vk-1F.js";import"./ErrorBarContext-Ds-O_y7c.js";import"./SetGraphicalItem-E9ZmCwq_.js";import"./ActiveShapeUtils-O8tfyViN.js";import"./useEffectiveDataKey-DHKbT2hg.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
