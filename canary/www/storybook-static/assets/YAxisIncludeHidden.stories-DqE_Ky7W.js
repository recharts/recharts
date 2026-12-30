import{r as f,R as e}from"./iframe-CU5nsyqM.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BwRlA3XP.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DVnMkz-c.js";import{C as k}from"./ComposedChart-DBDb3jMw.js";import{X as K}from"./XAxis-DlPZbLMB.js";import{L as v}from"./Legend-CUQZwGQh.js";import{B as a}from"./Bar-CgtPvoX8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DSKtdfZB.js";import"./get-DkFe6FfX.js";import"./Label-YoWZdKlv.js";import"./Text-BcgdaiiD.js";import"./ZIndexLayer-C0Wj8kPR.js";import"./index-DBxfR7aX.js";import"./index-CwCmMSmn.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CDyasren.js";import"./redux-toolkit.esm-CC_1QuUM.js";import"./zoomAnimationRegistry-CuWmjr8j.js";import"./renderedTicksSlice-iWwIX_ZR.js";import"./index-O4O7-udP.js";import"./index-CoZKBeqo.js";import"./axisSelectors-Ce6G_bZq.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-B7giTbzL.js";import"./tags-1ets24TJ.js";import"./Layer-B9yQtoEO.js";import"./types-DJiHeotk.js";import"./getTicks-CbOlofoo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DW5rarFW.js";import"./index-Co59G4Mz.js";import"./fillDefinitions-DCFtuGHY.js";import"./CartesianChart-COTjKIJd.js";import"./chartDataContext-DaNwEthG.js";import"./CategoricalChart-mB9sbr8L.js";import"./Symbols-DOdnxXoj.js";import"./symbol-Dah_HMsn.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-6XMucK_8.js";import"./Rectangle-C5ol-ydV.js";import"./useAnimationId-0eMnfK1g.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CMMb8lQa.js";import"./tooltipContext-HAyUbr8e.js";import"./ErrorBarContext-DXXe2sjU.js";import"./activeRowSelectors-DIOvpTwk.js";import"./activeStyles-CyQs7ON-.js";import"./SetGraphicalItem-hQrY0laX.js";import"./getZIndexFromUnknown-CPKXLa_V.js";import"./useEffectiveDataKey-wmMDT1ox.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
