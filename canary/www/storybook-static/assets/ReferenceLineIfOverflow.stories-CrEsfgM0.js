import{R as e}from"./iframe-B92na48I.js";import{R as a}from"./zIndexSlice-DW3y1ABj.js";import{C as p}from"./ComposedChart-CAoPp8dd.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CtbrnESF.js";import{X as f}from"./XAxis-CxZvJIOE.js";import{Y as l}from"./YAxis-EydTEFfS.js";import{L as d}from"./Line-NFCUVfTP.js";import{R as h}from"./ReferenceLine-DTzNCCpa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DHZF0air.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Hqt_jeL3.js";import"./index-St5GVOCn.js";import"./index-BUP1LnQ-.js";import"./RechartsWrapper-Byb9LK0l.js";import"./axisSelectors-DxYk_FL0.js";import"./polarAxisSelectors-Bl0uaXnM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-oWGp4X9q.js";import"./index-Ctl_6pfh.js";import"./index-CaF59ucd.js";import"./renderedTicksSlice-D4V2BRFh.js";import"./index-CvqTBBls.js";import"./fillDefinitions-EDWQam_6.js";import"./CartesianChart-CHKvVOda.js";import"./chartDataContext-CFBlzNQB.js";import"./CategoricalChart-DpOaLd4g.js";import"./CartesianAxis-ou2TV1V0.js";import"./Layer-CSkMjc0P.js";import"./Text-BPGN8Jd5.js";import"./ZIndexLayer-CNpsMA2k.js";import"./Label-Crpjx1ju.js";import"./types-UmPV5Hpb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BclJolnX.js";import"./Curve-Cp1c1ab1.js";import"./step-CX7u3vzI.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BgU-ys9D.js";import"./ActivePoints-BJGtU42y.js";import"./Dot-BKbvTXX_.js";import"./activeStyles-Cm2KRlBC.js";import"./useAnimationId-OzC2qqWk.js";import"./Symbols-BLQydC5i.js";import"./symbol-Cgnsch1o.js";import"./ErrorBarContext-DSmI776o.js";import"./SetGraphicalItem-DMiaCKvC.js";import"./ActiveShapeUtils-V0Ex0b07.js";import"./useEffectiveDataKey-CnYzPBM7.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
