import{R as e}from"./iframe-szo8iWiu.js";import{R as a}from"./zIndexSlice-D68Rm5K2.js";import{C as p}from"./ComposedChart-DEz8nD_7.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CFPSUlsD.js";import{X as f}from"./XAxis-s9Z9qfBN.js";import{Y as l}from"./YAxis-BFLmruOn.js";import{L as d}from"./Line-DDpLnZSt.js";import{R as h}from"./ReferenceLine-BOrH8gyv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./RechartsWrapper-Bln7Vcgn.js";import"./axisSelectors-Cs9Hl2gg.js";import"./viewport-CvRhHQ9Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./getTicks-D7VfjnId.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./Layer-mIhGLQCx.js";import"./Label-BA0ywvyG.js";import"./types-Do1RemAU.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BkHAZoyA.js";import"./step-Cd7zEN-7.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CZ1Z_3aC.js";import"./dataEntryStyles-C1melq9y.js";import"./ActivePoints-PIlvW8qG.js";import"./Dot-ZBH063rb.js";import"./Symbols-BKyFmiDy.js";import"./symbol-D7tdgNBf.js";import"./activeStyles-CYy_R9Kv.js";import"./ErrorBarContext-BH5aeO7R.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./useIsDotOffScreen-2A9uD7Rw.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
