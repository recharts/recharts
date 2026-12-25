import{R as e}from"./iframe-CG42zXph.js";import{R as a}from"./zIndexSlice-D3VpAw2w.js";import{C as p}from"./ComposedChart-DZz-AOGT.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C-tPqMS3.js";import{X as f}from"./XAxis-xsM7SUYv.js";import{Y as l}from"./YAxis-BzGg-Aqd.js";import{L as d}from"./Line-CVbaV2LQ.js";import{R as h}from"./ReferenceLine-Sxmfl02m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDbxfic6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BA9KyYUv.js";import"./index-TV_fQNAi.js";import"./index-DyFkLGmD.js";import"./RechartsWrapper-IKaMXkSF.js";import"./axisSelectors-sMGZ42iZ.js";import"./polarAxisSelectors-wvOrxu0x.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bx3974Ev.js";import"./index-PrtuQCyE.js";import"./renderedTicksSlice-CBXinj1V.js";import"./index-C7se6jAF.js";import"./fillDefinitions-BZtx9mgN.js";import"./CartesianChart-GXh26QHF.js";import"./chartDataContext-DhmJGhzo.js";import"./CategoricalChart-Cpf25_iU.js";import"./CartesianAxis-CZ3J3hR9.js";import"./tags-1ets24TJ.js";import"./Layer-C8_o6RJq.js";import"./Text-CVOFOoEG.js";import"./ZIndexLayer-D4qvyO_u.js";import"./Label-CUniXOO8.js";import"./types-kJIvYfhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-VA7vFFr1.js";import"./dataEntryStyles-CIwDXJ8V.js";import"./Curve-B_yZBZuh.js";import"./step-CKPRYUqd.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DyR_GgL-.js";import"./ActivePoints-69W1tW1o.js";import"./Dot-BlYY5sge.js";import"./Symbols-DGk4kua_.js";import"./symbol-u3As93ID.js";import"./activeStyles-B52t0XVA.js";import"./ErrorBarContext-CEsKMwmw.js";import"./SetGraphicalItem-BRGnYqqr.js";import"./ActiveShapeUtils-DujITbce.js";import"./useEffectiveDataKey-PNWmVvgl.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
