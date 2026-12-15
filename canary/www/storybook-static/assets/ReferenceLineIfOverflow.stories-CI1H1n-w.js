import{R as e}from"./iframe-BTWM0r_p.js";import{R as a}from"./zIndexSlice-FSdM67Ux.js";import{C as p}from"./ComposedChart-mcYjLOXN.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-czo8Ftqz.js";import{X as f}from"./XAxis-Bf4ynbJR.js";import{Y as l}from"./YAxis-CwPevhjH.js";import{L as d}from"./Line-Dpzgw_-9.js";import{R as h}from"./ReferenceLine-BZkRcMQM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DJ4tBTvo.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-x2YliAKT.js";import"./index-C2S4w8Fo.js";import"./index-DUGvZHlg.js";import"./RechartsWrapper-CeZjsZoE.js";import"./axisSelectors-CFNlounj.js";import"./polarAxisSelectors-wgyznfuR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-uPU_PezM.js";import"./index-TGLGKr_s.js";import"./renderedTicksSlice-sDHLpR70.js";import"./index-CN9S2EXu.js";import"./fillDefinitions-D0F6uwJH.js";import"./CartesianChart-B2arQoUs.js";import"./chartDataContext-QCP4ZWYq.js";import"./CategoricalChart-DPszxidx.js";import"./CartesianAxis-rfD6HB5a.js";import"./tags-1ets24TJ.js";import"./Layer-BiarzgQN.js";import"./Text-BGRKIhZS.js";import"./ZIndexLayer-B0NLziHC.js";import"./Label-hpJXxN3O.js";import"./types-DgKGlQQU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BIDZJId0.js";import"./Curve-7mh0UNhW.js";import"./step-DsWExjLx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DZ5LZHI_.js";import"./dataEntryStyles-VIjggxo6.js";import"./ActivePoints-C8o-0mZT.js";import"./Dot-DvV3tDpn.js";import"./activeStyles-D4GeFPsi.js";import"./Symbols-5C7_4E5H.js";import"./symbol-C9BRjl__.js";import"./ErrorBarContext-xtoUtmal.js";import"./SetGraphicalItem-YpwPTPQ8.js";import"./ActiveShapeUtils-CF3mgZmu.js";import"./useEffectiveDataKey-BZSZ9s_y.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
