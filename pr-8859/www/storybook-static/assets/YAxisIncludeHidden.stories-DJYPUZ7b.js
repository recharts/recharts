import{r as f,R as e}from"./iframe-CSYbsnRZ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Cs-1l8fn.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BZRjrftc.js";import{C as k}from"./ComposedChart-D54tu_tT.js";import{X as K}from"./XAxis-CGWUrTA1.js";import{L as v}from"./Legend-CI5FY_9-.js";import{B as a}from"./Bar-C-YYdh-B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W4IkhYr-.js";import"./get-DkFe6FfX.js";import"./Label-CHJq413w.js";import"./Text-DbLetFU0.js";import"./ZIndexLayer-vO6FOyeH.js";import"./index-DVj5b6P5.js";import"./index-Do1h1M-k.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DCkuO9OJ.js";import"./redux-toolkit.esm-xOZQZQtP.js";import"./zoomAnimationRegistry-DZLyU1hy.js";import"./renderedTicksSlice-8bd7mGcK.js";import"./index-BPL8ULRm.js";import"./index-CSzeP254.js";import"./axisSelectors-DrxA-jMo.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DxWXv2Rr.js";import"./tags-1ets24TJ.js";import"./Layer-B28sm5JX.js";import"./types-C32iagKU.js";import"./getTicks-DhD-bLb4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C1W3xKPZ.js";import"./index-BLS8yhVN.js";import"./fillDefinitions-DX0xAMMr.js";import"./CartesianChart-BSPrTgQM.js";import"./chartDataContext-D_BzBxFh.js";import"./CategoricalChart-AD8jwDFw.js";import"./Symbols-DRCXuO2k.js";import"./symbol-DlqVlgjP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-b55HGHKA.js";import"./Rectangle-BPg-uMVz.js";import"./useAnimationId-OZluSlqI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D3ZU4ddg.js";import"./tooltipContext-DOt-C8dq.js";import"./ErrorBarContext-BJ-BModZ.js";import"./activeRowSelectors-D27aaEI3.js";import"./activeStyles-B9bO2kC4.js";import"./SetGraphicalItem-B-DVTOZs.js";import"./getZIndexFromUnknown-CEMlrVlL.js";import"./useEffectiveDataKey-CufRAcIw.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
