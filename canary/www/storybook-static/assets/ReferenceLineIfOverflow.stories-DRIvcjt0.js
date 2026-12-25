import{R as e}from"./iframe-N76OpCzS.js";import{R as a}from"./zIndexSlice-Tqcj6VRM.js";import{C as p}from"./ComposedChart-DlJhkuls.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-tjebG1dW.js";import{X as f}from"./XAxis-DmNcZQsd.js";import{Y as l}from"./YAxis-DZGYEbw4.js";import{L as d}from"./Line-D3keXoCA.js";import{R as h}from"./ReferenceLine-UxEwO0Or.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-TV38mx.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-S2mOCsif.js";import"./index-BpnJinDB.js";import"./index-DHqb46_r.js";import"./RechartsWrapper-Bd3Bt8nR.js";import"./axisSelectors-uVG132wl.js";import"./polarAxisSelectors-DqVKchIX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-T0f1NrTp.js";import"./index-DClHje7h.js";import"./renderedTicksSlice-WQMkNgRN.js";import"./index-BlnsenxF.js";import"./fillDefinitions-y1gn1Kyh.js";import"./CartesianChart-Na3e3JoN.js";import"./chartDataContext-CJM_YnMl.js";import"./CategoricalChart-B4QjSdfZ.js";import"./CartesianAxis-m8-K0A5k.js";import"./tags-1ets24TJ.js";import"./Layer-C0LhKnCT.js";import"./Text-CPcRzTh3.js";import"./ZIndexLayer-DM2-OSYd.js";import"./Label-BF1dmjYX.js";import"./types-CHt__MfM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-CYONnoex.js";import"./dataEntryStyles-BPsjQE1P.js";import"./Curve-DPaUUi-P.js";import"./step-X-4YaLi9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BtZurouq.js";import"./ActivePoints-XKuPSdUP.js";import"./Dot-Hxt6Qm55.js";import"./Symbols-BRRaucCm.js";import"./symbol-D04VEcPT.js";import"./activeStyles-BMQChZ5z.js";import"./ErrorBarContext-CQC7Mf1R.js";import"./SetGraphicalItem-DGR-V1_x.js";import"./ActiveShapeUtils-Bu-pQQ1o.js";import"./useEffectiveDataKey-DJQ0lHWg.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
