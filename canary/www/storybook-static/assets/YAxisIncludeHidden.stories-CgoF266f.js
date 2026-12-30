import{r as f,R as e}from"./iframe-FppEV80T.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-4-UfZbzR.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-4ODhhyqZ.js";import{C as k}from"./ComposedChart-QY2wcDuc.js";import{X as K}from"./XAxis-BlkSF5cB.js";import{L as v}from"./Legend-CVh8xzc-.js";import{B as a}from"./Bar-Cre0dQ2a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CHqAPZW0.js";import"./get-DkFe6FfX.js";import"./Label-Dslnqrll.js";import"./Text-CajZn3J_.js";import"./ZIndexLayer-CUOyFvzE.js";import"./index-k-VVBh8x.js";import"./index-C5mFD7Tz.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-B4aPPLXN.js";import"./redux-toolkit.esm-DV7o1pMv.js";import"./zoomAnimationRegistry-Dd7GPkaX.js";import"./renderedTicksSlice--2WoD8On.js";import"./index-D1WhwLM0.js";import"./index-DLGoMHb1.js";import"./axisSelectors-BWQtFpeL.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-VCXyr154.js";import"./tags-1ets24TJ.js";import"./Layer-DbycnmHj.js";import"./types-DckNDSfl.js";import"./getTicks-B6locHyC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BobSd1TD.js";import"./index-Dsx25XuI.js";import"./fillDefinitions-CHAbJleQ.js";import"./CartesianChart-OoZ4rzEB.js";import"./chartDataContext-DdpnJkT-.js";import"./CategoricalChart-DlNeZrN1.js";import"./Symbols-c1-VNvia.js";import"./symbol-CAapQOfq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CV1fx7B5.js";import"./Rectangle-Ck2pfeeb.js";import"./useAnimationId-BWlOWJPD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BN48Q5bY.js";import"./tooltipContext-_2Dtqtpd.js";import"./ErrorBarContext-zlGVc4JM.js";import"./activeRowSelectors-DZ4csCSM.js";import"./activeStyles-D35ap-91.js";import"./SetGraphicalItem-0YXqP8N0.js";import"./getZIndexFromUnknown-DzSZtsOj.js";import"./useEffectiveDataKey-CY-0So-4.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
