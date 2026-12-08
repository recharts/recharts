import{R as e}from"./iframe-E2wcIDtR.js";import{R as a}from"./zIndexSlice-BbCuaMJ2.js";import{C as p}from"./ComposedChart-bDawSOkp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-ClFKRq_0.js";import{X as f}from"./XAxis-BACCkBRE.js";import{Y as l}from"./YAxis-DB9HqXLt.js";import{L as d}from"./Line-DXB_uvLx.js";import{R as h}from"./ReferenceLine-C6BJzSNJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQWiHgeL.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-JYS2LPTP.js";import"./index-DFaZdhyt.js";import"./index-hXWgREqP.js";import"./RechartsWrapper-Bqaff60J.js";import"./axisSelectors-1_VXAR5r.js";import"./polarAxisSelectors-CLKv90AN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBTdbjfD.js";import"./index-BtXmyFse.js";import"./index-BqyOvZtk.js";import"./renderedTicksSlice-C9iZYB8o.js";import"./index-NlhXn3Cm.js";import"./fillDefinitions-Cxe_LDcY.js";import"./CartesianChart-CG6C3Nm0.js";import"./chartDataContext-CZj1s5cg.js";import"./CategoricalChart-CzY63iWh.js";import"./CartesianAxis-opLehof3.js";import"./Layer-C0YkVr4L.js";import"./Text-B5hhXUlk.js";import"./ZIndexLayer-DiT_7wTz.js";import"./Label-CrkP2NEu.js";import"./types-CNtmp2K0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CBZZA28J.js";import"./Curve-BO6ohFie.js";import"./step-DXBlY-sp.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CMbPFI3N.js";import"./useAnimationId-MJu2JxDZ.js";import"./dataEntryStyles-SUklJBkP.js";import"./ActivePoints-B3JxMZDK.js";import"./Dot-sEMW3_UL.js";import"./activeStyles-VIZpZPiM.js";import"./Symbols-BSa62ojo.js";import"./symbol-9xdGTtdD.js";import"./ErrorBarContext-CFM-pUjM.js";import"./SetGraphicalItem-DSZwGaxw.js";import"./ActiveShapeUtils-Cv1y-IwC.js";import"./useEffectiveDataKey-CMKfSmKy.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
