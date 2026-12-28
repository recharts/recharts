import{R as e}from"./iframe-B1LV-w8m.js";import{R as a}from"./zIndexSlice-B0OGSED5.js";import{C as p}from"./ComposedChart-CwPtuBGE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BDBknbed.js";import{X as f}from"./XAxis-CqEQQz8u.js";import{Y as l}from"./YAxis-ihEpXTQA.js";import{L as d}from"./Line-B5Nmqrn5.js";import{R as h}from"./ReferenceLine-DF2FD2mA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./RechartsWrapper-MU3OELFR.js";import"./axisSelectors-ckwnIhlc.js";import"./viewport-BqXyO_Og.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./getTicks-DC-myTE2.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./Layer-B-k_7z2h.js";import"./Label-d0XuY6xD.js";import"./types-DTyln5u5.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-D27YM33D.js";import"./step-BltuS9Ny.js";import"./path-BBMZd4YL.js";import"./useAnimationId-RMq_t0rB.js";import"./dataEntryStyles-CrEFguW3.js";import"./ActivePoints-CyrX8Dr0.js";import"./Dot-DzCAGCMC.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./activeStyles-BpemluXj.js";import"./ErrorBarContext-DUnkHygN.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./useIsDotOffScreen-D8KtWm5R.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./useEffectiveDataKey-DKeyEawm.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
