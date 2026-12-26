import{R as e}from"./iframe-yAMwKFAL.js";import{R as a}from"./zIndexSlice-0O1khizf.js";import{C as p}from"./ComposedChart-DQHHJrNA.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DB6oYu1A.js";import{X as f}from"./XAxis-C7fIxb3S.js";import{Y as l}from"./YAxis-BySvucSa.js";import{L as d}from"./Line-C-lxh6NG.js";import{R as h}from"./ReferenceLine-CqD1w7MM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./RechartsWrapper-BqBODq4w.js";import"./axisSelectors-B-ucrrh5.js";import"./polarAxisSelectors-sTuksrXG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Caj-8mkI.js";import"./index-4cNXvez4.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./Layer-DlB3ubue.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./Label-Dvm2sYkh.js";import"./types-D2ICZOA2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BqPByBma.js";import"./step-BvkVbMTb.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";import"./useAnimationId-DkqtBH4C.js";import"./dataEntryStyles-C9gy5_-S.js";import"./ActivePoints-DPErRhL3.js";import"./Dot-FbUbr8hw.js";import"./Symbols-D_4P5wSJ.js";import"./symbol-B88LoLOR.js";import"./activeStyles-BK2toEUx.js";import"./ErrorBarContext-BNA2tIdv.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./useIsDotOffScreen-DY5iDyDE.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./useEffectiveDataKey-DiJU7Xc-.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,xe as __namedExportsOrder,ye as default};
