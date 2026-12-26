import{r as f,R as e}from"./iframe-B5PIMhaO.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BEMLsYag.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DG3QQYQ_.js";import{C as k}from"./ComposedChart-CWtZ5fuG.js";import{X as K}from"./XAxis-BIuK5US-.js";import{L as v}from"./Legend-BVCq3dUi.js";import{B as a}from"./Bar-C3J0eZ4U.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvRQ5GC2.js";import"./get-DkFe6FfX.js";import"./Label-Bm1FeSNs.js";import"./Text-wqU9-XbC.js";import"./ZIndexLayer-CdIHwnAB.js";import"./index-CluwFTu_.js";import"./index-D9TBnxl1.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BWZ6fjbP.js";import"./redux-toolkit.esm-DS0RrPre.js";import"./zoomAnimationRegistry-krozGg96.js";import"./renderedTicksSlice-cb_Ll5co.js";import"./index-fSG8WKK1.js";import"./index-D836eFXJ.js";import"./axisSelectors-DozcqWHe.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-oBNZ1iS_.js";import"./tags-1ets24TJ.js";import"./Layer-Dknfundc.js";import"./types-DqPeCamK.js";import"./getTicks-CbDZQY7T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BRUF3hpR.js";import"./index-Bal3-ZBs.js";import"./fillDefinitions-CY2ZwvAT.js";import"./CartesianChart-DLnkWsKM.js";import"./chartDataContext-BoV20NFA.js";import"./CategoricalChart-CGjmywrO.js";import"./Symbols-CYtRCA8H.js";import"./symbol-DdX7htoy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D58zXSBU.js";import"./Rectangle-CP0-9zFo.js";import"./useAnimationId-ZKpYxT6V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bs8b6uGf.js";import"./tooltipContext-BijX9Ayl.js";import"./ErrorBarContext-Cx_lfvtT.js";import"./activeRowSelectors-CAd1bYVD.js";import"./activeStyles-DuFeQuBE.js";import"./SetGraphicalItem-BCQO-gqK.js";import"./getZIndexFromUnknown-C5YKyLiF.js";import"./useEffectiveDataKey-qinnSO25.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
