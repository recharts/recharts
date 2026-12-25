import{r as f,R as e}from"./iframe-CUOcZ7-y.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C2E2X2LO.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D7sLOh3C.js";import{C as k}from"./ComposedChart-DqdDdQTC.js";import{X as K}from"./XAxis-DWePWK_X.js";import{L as v}from"./Legend-jHuFdmbH.js";import{B as a}from"./Bar-DzGm7c6s.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BbiufCvh.js";import"./get-DkFe6FfX.js";import"./Label-CKmVEHYH.js";import"./Text-CDRysOwJ.js";import"./ZIndexLayer-aFfbGHsr.js";import"./index-huZrJbzC.js";import"./index-CWinYF8s.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CDLfRhCv.js";import"./redux-toolkit.esm-CZrG8pxK.js";import"./axisSelectors-CacJofA_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-TpTBwut3.js";import"./tags-1ets24TJ.js";import"./Layer-pRH1dFyo.js";import"./types-oLPF9o_D.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DVQN4dDR.js";import"./index-BXhhTtWB.js";import"./index-Bm_tTW9J.js";import"./RechartsWrapper-GtX1FCWx.js";import"./index-pRo8y8JI.js";import"./fillDefinitions-D4V5rAYV.js";import"./CartesianChart-BbfjN53p.js";import"./chartDataContext-B8ytyL7b.js";import"./CategoricalChart-CZeANZnR.js";import"./Symbols-D74FJoSx.js";import"./symbol-Cxde0Dbu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DKZH49Kn.js";import"./Rectangle-BfAWvAdJ.js";import"./useAnimationId-xBJtgWeF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-NhwvBfak.js";import"./tooltipContext-DZw1iZR-.js";import"./ErrorBarContext-pLRve18a.js";import"./activeStyles-Bz5oJTHy.js";import"./SetGraphicalItem-B-_o5FgC.js";import"./getZIndexFromUnknown-LyCFHd2K.js";import"./useEffectiveDataKey-DmDjsr6A.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
