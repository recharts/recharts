import{r as f,R as e}from"./iframe-76lPRmCK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Dc0j_Cz4.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-78B4sQUk.js";import{C as k}from"./ComposedChart-BvDzi_ml.js";import{X as K}from"./XAxis-CeHWZIfR.js";import{L as v}from"./Legend-CQZehyUB.js";import{B as a}from"./Bar-DuJv3_Is.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BfyxItwW.js";import"./get-cmkoey9f.js";import"./Label-ZBDNvnVA.js";import"./Text-BbpnDADx.js";import"./ZIndexLayer-nTtyjQ_y.js";import"./index-B975qK5B.js";import"./index-BM6xXtsm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-KWIFXb9n.js";import"./redux-toolkit.esm-yRU8SLY8.js";import"./axisSelectors-BxITNBiW.js";import"./diverging-CLUY1ETt.js";import"./CartesianAxis-CFIoFlQq.js";import"./Layer-Bl4_p7tQ.js";import"./types-DenrudN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-75xhJAcv.js";import"./index-BMsBarW3.js";import"./index-D-zUaDrn.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BrK-Aryd.js";import"./index-n2xnZ2a-.js";import"./fillDefinitions-BTZ0tgSM.js";import"./CartesianChart-armW5EbT.js";import"./chartDataContext-VntjW93M.js";import"./CategoricalChart-BjdNeZus.js";import"./Symbols-BgX9PhQk.js";import"./symbol-8CqJa3yJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CrLxrl6s.js";import"./uniqBy-CMdL50NP.js";import"./iteratee-CXsqtLH9.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DRwXtOFr.js";import"./Rectangle-C_wWL1Xb.js";import"./useAnimationId-zHM8H0JV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CdwKqwjG.js";import"./tooltipContext-B8kSaRpy.js";import"./ErrorBarContext-BQq0_Wa6.js";import"./activeStyles-D87wh8s_.js";import"./SetGraphicalItem-4PKddJ8E.js";import"./getZIndexFromUnknown-B-e7Sp56.js";import"./useEffectiveDataKey-lk57BKyR.js";import"./useZoomAwareAnimation-COnylpsr.js";import"./omit-DY-74xZv.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
