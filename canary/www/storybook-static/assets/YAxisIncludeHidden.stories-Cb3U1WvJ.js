import{r as f,R as e}from"./iframe-szo8iWiu.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BFLmruOn.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D68Rm5K2.js";import{C as k}from"./ComposedChart-DEz8nD_7.js";import{X as K}from"./XAxis-s9Z9qfBN.js";import{L as v}from"./Legend-B3PV9YyV.js";import{B as a}from"./Bar-DbZzPdlh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./Label-BA0ywvyG.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CvRhHQ9Q.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./axisSelectors-Cs9Hl2gg.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./Layer-mIhGLQCx.js";import"./types-Do1RemAU.js";import"./getTicks-D7VfjnId.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Bln7Vcgn.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./Symbols-BKyFmiDy.js";import"./symbol-D7tdgNBf.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C1melq9y.js";import"./Rectangle-BjHpr8zm.js";import"./useAnimationId-CZ1Z_3aC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./tooltipContext-e1vTR39s.js";import"./ErrorBarContext-BH5aeO7R.js";import"./activeRowSelectors-BmGuYo1_.js";import"./activeStyles-CYy_R9Kv.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./getZIndexFromUnknown-W5bepmKo.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./combineBarPosition-CnaM2FdZ.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
