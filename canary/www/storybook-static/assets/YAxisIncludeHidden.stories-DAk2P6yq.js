import{r as f,R as e}from"./iframe-BjSIIAae.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-j7buOo5Y.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CVwCfPpD.js";import{C as k}from"./ComposedChart-C1j41CsT.js";import{X as K}from"./XAxis-BZSvsukR.js";import{L as v}from"./Legend-2RSSiagQ.js";import{B as a}from"./Bar-DObBnpXR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQ-2WDpW.js";import"./get-CjriyByo.js";import"./Label-K60ol7mR.js";import"./Text-KXZakidp.js";import"./ZIndexLayer--j67EIWz.js";import"./index-DJO51pgm.js";import"./index-rtWt6BBQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-VeGcuJ8u.js";import"./redux-toolkit.esm-DAmDCQPp.js";import"./axisSelectors-BLMled7l.js";import"./diverging-Dr7GAk9V.js";import"./CartesianAxis-CVltJ7Sx.js";import"./Layer-CVLA0PUO.js";import"./types-B-9_zkoM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CphhCx0g.js";import"./index-CyrVuynB.js";import"./index-C72bKioL.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-fmBRAI2K.js";import"./index-BQ9DJwAu.js";import"./fillDefinitions-CM1Dmkqq.js";import"./CartesianChart-MWN2xsI0.js";import"./chartDataContext-C8NHUwIf.js";import"./CategoricalChart-DD6jfreX.js";import"./Symbols-DGV3I6kD.js";import"./symbol-DPWvYLjt.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CVCGaW3q.js";import"./uniqBy-Dzkcdn6H.js";import"./iteratee-3mtdMtI-.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-DxriHJI8.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DS61Bt6m.js";import"./useAnimationId-sywHFO1Y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmQ6d1Zg.js";import"./tooltipContext-7Ko6tNcj.js";import"./ErrorBarContext-BvhwwyOe.js";import"./activeStyles-CxTYu7f5.js";import"./SetGraphicalItem-Cfj13pD7.js";import"./getZIndexFromUnknown-DNe5ShWT.js";import"./useEffectiveDataKey-SNJjpH0t.js";import"./useZoomAwareAnimation-D012TjGI.js";import"./omit-C2kWPZqB.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
