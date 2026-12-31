import{R as e}from"./iframe-fxXOGGFJ.js";import{R as a}from"./zIndexSlice-ANnOZCR4.js";import{C as p}from"./ComposedChart-B4wMaIF-.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CE2Lk4Fx.js";import{X as f}from"./XAxis-CjGJWQ8W.js";import{Y as l}from"./YAxis-7xxPCl5s.js";import{L as d}from"./Line-B58n6xCQ.js";import{R as h}from"./ReferenceLine-C01IYibY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D65PdDQf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-NNfPfEDG.js";import"./index-BBAptbjI.js";import"./index-eqkRxEhB.js";import"./RechartsWrapper-BvzjDTss.js";import"./axisSelectors-CUYPvWCK.js";import"./viewport-BGTmJTTH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C2WKMQmN.js";import"./index-VjyPOBY2.js";import"./renderedTicksSlice-CRe6YrOc.js";import"./index-C83H5wcw.js";import"./fillDefinitions-BgSeNuLm.js";import"./CartesianChart-82Ipb7N8.js";import"./chartDataContext-Bmp9FsS7.js";import"./CategoricalChart-CwOofm3n.js";import"./getTicks-CTPIAhJe.js";import"./Text-DqUdGcjc.js";import"./ZIndexLayer-D5r5QeH4.js";import"./CartesianAxis-9Lw_USqR.js";import"./tags-1ets24TJ.js";import"./Layer-CMlCeTA1.js";import"./Label-DYUQmiOV.js";import"./types-qibUZlb0.js";import"./zoomAnimationRegistry-C36DQqXA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BbLOz4XG.js";import"./step-Oc__9YEV.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DewFjA9Z.js";import"./dataEntryStyles-BlFv6p-n.js";import"./ActivePoints-DSOe3nu7.js";import"./Dot-C28C-x_M.js";import"./Symbols-C_ohCHGx.js";import"./symbol--OsKWJvr.js";import"./activeStyles-CljZQPjT.js";import"./ErrorBarContext-CaTBC_Bc.js";import"./SetGraphicalItem-Cr1ubbld.js";import"./useIsDotOffScreen-DLdOYbIx.js";import"./ActiveShapeUtils-C57bNLqn.js";import"./useEffectiveDataKey-DsNnBcB5.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
