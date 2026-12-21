import{r as f,R as e}from"./iframe-onB1np7J.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BSFeRNC-.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-5Gas_rI7.js";import{C as k}from"./ComposedChart-eZTnVsyF.js";import{X as K}from"./XAxis-Cw5gMa2X.js";import{L as v}from"./Legend-CZfnli43.js";import{B as a}from"./Bar-B_0mX9yn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPuRLb2Q.js";import"./get-DkFe6FfX.js";import"./Label-Cfnk2W3H.js";import"./Text-Bq8E0Pil.js";import"./ZIndexLayer-C4AfchXU.js";import"./index-BC5TVvnJ.js";import"./index-Cgudwudw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-xGnkqyer.js";import"./redux-toolkit.esm-IW2FJQ1j.js";import"./axisSelectors-BmXKXKG_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-EXZWBAS8.js";import"./tags-1ets24TJ.js";import"./Layer-CUsu_2j9.js";import"./types-BRTHR7SU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DgWCjD8S.js";import"./index-B1g8FNOV.js";import"./index-DK7-Y6bH.js";import"./RechartsWrapper-DyLMcEh3.js";import"./index-BRABWzEp.js";import"./fillDefinitions-BxM3uN7u.js";import"./CartesianChart-DFSswSdA.js";import"./chartDataContext-DaJC_VaS.js";import"./CategoricalChart-BdRHBa4I.js";import"./Symbols-B9nB6fAR.js";import"./symbol-D8MdEfaS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BONXU8AP.js";import"./Rectangle-DPdsF3BM.js";import"./useAnimationId-BIRH074a.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CASSF5Ub.js";import"./tooltipContext-DVDawZFE.js";import"./ErrorBarContext-Fzl2_tWS.js";import"./activeStyles-WHgACugh.js";import"./SetGraphicalItem-BEelELEg.js";import"./getZIndexFromUnknown-LU4en1fc.js";import"./useEffectiveDataKey-Dbce5Dam.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
