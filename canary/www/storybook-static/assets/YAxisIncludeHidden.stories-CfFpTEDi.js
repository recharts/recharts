import{r as f,R as e}from"./iframe-Cn0vt1m3.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-aXZHi1Pq.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DZycfDml.js";import{C as k}from"./ComposedChart-BP06Wg4b.js";import{X as K}from"./XAxis-B5BiyGuM.js";import{L as v}from"./Legend-CYqBXNvd.js";import{B as a}from"./Bar-CgwlG1ez.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dUStidEe.js";import"./get-DkFe6FfX.js";import"./Label-DERbsxdd.js";import"./Text-5cqgW5Nx.js";import"./ZIndexLayer-KExQuciy.js";import"./index-CusiHegt.js";import"./index-CeW_Gknz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DYEDFUf0.js";import"./redux-toolkit.esm-COYrQXF9.js";import"./axisSelectors-65H2gooO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BxP4Xmaa.js";import"./tags-1ets24TJ.js";import"./Layer-BLuxwF41.js";import"./types-DnHpXXGJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-lTq10NaO.js";import"./index-BIDRZzDc.js";import"./index-GHTaOY3Z.js";import"./RechartsWrapper-gwNtRx_I.js";import"./index-Dp7ni2L9.js";import"./fillDefinitions-BEO1cjho.js";import"./CartesianChart-lCiuNe6I.js";import"./chartDataContext-Co5rFxFi.js";import"./CategoricalChart-ZBA_mHXT.js";import"./Symbols-BzbQ9c_7.js";import"./symbol-CQdnrPfH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BOnsA8Kt.js";import"./Rectangle-XdFL1V4X.js";import"./useAnimationId-D30qqIiV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuakjDBC.js";import"./tooltipContext-DniYG7Uo.js";import"./ErrorBarContext-CqUgqN4j.js";import"./activeStyles-BDo0woUc.js";import"./SetGraphicalItem-BIGswzdD.js";import"./getZIndexFromUnknown-qsJDQoaG.js";import"./useEffectiveDataKey-D2ejUlrr.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
