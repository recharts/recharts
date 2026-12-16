import{r as f,R as e}from"./iframe-C8WzLcL-.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CsspcPYt.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bi3YIPUw.js";import{C as k}from"./ComposedChart-D8jSx7oK.js";import{X as K}from"./XAxis-BfPi4vDZ.js";import{L as v}from"./Legend-DcHT9vRW.js";import{B as a}from"./Bar-BLegBGm0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./Label-BW7OeOik.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./axisSelectors-CYGUEtF-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-dwzG4X9-.js";import"./tags-1ets24TJ.js";import"./Layer-CWrj9N4-.js";import"./types-Dka_elXD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-BOEw3_g-.js";import"./index-Bse_8bc5.js";import"./RechartsWrapper-CyWDYFc3.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./Symbols-CW_hReEf.js";import"./symbol-BHGaigaq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CyDt4jHV.js";import"./Rectangle-BurShZ1y.js";import"./useAnimationId-BZT5DK83.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./tooltipContext-BhJihJtY.js";import"./ErrorBarContext-CIpcSVVB.js";import"./activeStyles-BV0d9NUc.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./getZIndexFromUnknown-u9DbIHvx.js";import"./useEffectiveDataKey-mjrY4sxR.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
