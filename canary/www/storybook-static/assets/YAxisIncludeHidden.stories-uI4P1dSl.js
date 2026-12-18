import{r as f,R as e}from"./iframe-BJqYs9KD.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D3Y-h_kt.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cfc5DjQx.js";import{C as k}from"./ComposedChart-CGefXOx-.js";import{X as K}from"./XAxis-D0itBAqf.js";import{L as v}from"./Legend-e5tVbug3.js";import{B as a}from"./Bar-B6qEnein.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-rMU6JGvK.js";import"./get-DkFe6FfX.js";import"./Label-vQls_-Wo.js";import"./Text-4_p9qnSa.js";import"./ZIndexLayer-BzGo66fh.js";import"./index-DxINvD8Q.js";import"./index-C4unXbZ2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CzO4HLr6.js";import"./redux-toolkit.esm-BhKY8ifX.js";import"./axisSelectors-8V0jxBjE.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BuSng7Ss.js";import"./tags-1ets24TJ.js";import"./Layer-C5oO7W6I.js";import"./types-DDowzU7b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BS9P47a8.js";import"./index-DJ0TDKfF.js";import"./index-CHuzT07H.js";import"./RechartsWrapper-C2_7wUKT.js";import"./index-BM7A8Uwf.js";import"./fillDefinitions-BBAU9Rs0.js";import"./CartesianChart-S_VePw7G.js";import"./chartDataContext-B1hGBz76.js";import"./CategoricalChart-BRk9L581.js";import"./Symbols-DL8JQhnV.js";import"./symbol-DnMLwxgq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DTdnSlQ7.js";import"./Rectangle-sjzzaa_5.js";import"./useAnimationId-COfsNFIs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ClRiZmpf.js";import"./tooltipContext-BDNuGB3W.js";import"./ErrorBarContext-CYD_mVFV.js";import"./activeStyles-CNJm9eGL.js";import"./SetGraphicalItem-BI4RdWLq.js";import"./getZIndexFromUnknown-DFVHB3ts.js";import"./useEffectiveDataKey-CIxwXC8v.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
