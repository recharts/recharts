import{R as e}from"./iframe-CU5nsyqM.js";import{R as a}from"./zIndexSlice-DVnMkz-c.js";import{C as p}from"./ComposedChart-DBDb3jMw.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-d2IyY-Ti.js";import{X as f}from"./XAxis-DlPZbLMB.js";import{Y as l}from"./YAxis-BwRlA3XP.js";import{L as d}from"./Line-Boa_3TRb.js";import{R as h}from"./ReferenceLine-CVN8zVXC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DSKtdfZB.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CC_1QuUM.js";import"./index-DBxfR7aX.js";import"./index-CwCmMSmn.js";import"./RechartsWrapper-DW5rarFW.js";import"./axisSelectors-Ce6G_bZq.js";import"./viewport-CDyasren.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-O4O7-udP.js";import"./index-CoZKBeqo.js";import"./renderedTicksSlice-iWwIX_ZR.js";import"./index-Co59G4Mz.js";import"./fillDefinitions-DCFtuGHY.js";import"./CartesianChart-COTjKIJd.js";import"./chartDataContext-DaNwEthG.js";import"./CategoricalChart-mB9sbr8L.js";import"./getTicks-CbOlofoo.js";import"./Text-BcgdaiiD.js";import"./ZIndexLayer-C0Wj8kPR.js";import"./CartesianAxis-B7giTbzL.js";import"./tags-1ets24TJ.js";import"./Layer-B9yQtoEO.js";import"./Label-YoWZdKlv.js";import"./types-DJiHeotk.js";import"./zoomAnimationRegistry-CuWmjr8j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-PTht170f.js";import"./step-SZLjtZFH.js";import"./path-BBMZd4YL.js";import"./useAnimationId-0eMnfK1g.js";import"./dataEntryStyles-6XMucK_8.js";import"./ActivePoints-j_37YkCT.js";import"./Dot-BJllcpYa.js";import"./Symbols-DOdnxXoj.js";import"./symbol-Dah_HMsn.js";import"./activeStyles-CyQs7ON-.js";import"./ErrorBarContext-DXXe2sjU.js";import"./SetGraphicalItem-hQrY0laX.js";import"./useIsDotOffScreen-C4wR22ui.js";import"./ActiveShapeUtils-CMMb8lQa.js";import"./useEffectiveDataKey-wmMDT1ox.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
