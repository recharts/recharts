import{r as f,R as e}from"./iframe-Dyt_QbkA.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BYtD6eSc.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DNxkzd79.js";import{C as k}from"./ComposedChart-BNpdryK0.js";import{X as K}from"./XAxis-Dj9VPzsX.js";import{L as v}from"./Legend-CGSe-RUc.js";import{B as a}from"./Bar-HHD_ke8f.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./Label-CJ4GZIlc.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./axisSelectors-sKzdmKaU.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B5Q1DENx.js";import"./tags-1ets24TJ.js";import"./Layer-B4EOol-W.js";import"./types-DbFCsF4M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-DrYbbaru.js";import"./index-CGMCBYBl.js";import"./RechartsWrapper-40v_iH86.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./Symbols-BYYTdVJT.js";import"./symbol-f7WYSxOv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CHYNEsgq.js";import"./Rectangle-BlcbLKzA.js";import"./useAnimationId-Bf4fdX0M.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./tooltipContext-R5KVMz8i.js";import"./ErrorBarContext-CBg5taTe.js";import"./activeStyles-DfIK1zsw.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./getZIndexFromUnknown-h3tengf4.js";import"./useEffectiveDataKey-BBsNh3E2.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
