import{r as f,R as e}from"./iframe-CLjaqnAT.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B6ffazkQ.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dra26Hz0.js";import{C as k}from"./ComposedChart-Ctl9Wm53.js";import{X as K}from"./XAxis-fQnBjS6F.js";import{L as v}from"./Legend-KDpizNMT.js";import{B as a}from"./Bar-CoUvuouJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Lvi5Iykm.js";import"./get-CjriyByo.js";import"./Label-BuiUWea9.js";import"./Text-Dur9aTzz.js";import"./ZIndexLayer-CeWgx6zC.js";import"./index-DSqBgRR7.js";import"./index-BzMIk4bo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9gmyP701.js";import"./redux-toolkit.esm-BYptY1BX.js";import"./axisSelectors-CbA1e5AV.js";import"./diverging-B4bULup_.js";import"./CartesianAxis-tyJfwNtV.js";import"./Layer-B7FeTkw6.js";import"./types-qiEr4_MB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DmRXyKXb.js";import"./index-DwXnB6pk.js";import"./index-Biy1PN88.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DbAl2Zkb.js";import"./index-ZIgDt0Id.js";import"./fillDefinitions-B25O32J1.js";import"./CartesianChart-4zN_UbFc.js";import"./chartDataContext-wCGiV28k.js";import"./CategoricalChart-Cer-QsSV.js";import"./Symbols-XJvHSiku.js";import"./symbol-BUKB-QhU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B2-1BPv-.js";import"./uniqBy-vpKdZ28D.js";import"./iteratee-BPZWAqXo.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-CkzJm758.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dh-oNGwI.js";import"./useAnimationId-ZyhEvp6G.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CVq8VLLv.js";import"./tooltipContext-A_VA6mqo.js";import"./ErrorBarContext-DjPiDKP0.js";import"./activeStyles-Cae7fMkT.js";import"./SetGraphicalItem-98S_hhj_.js";import"./getZIndexFromUnknown-DRJfmvVu.js";import"./useEffectiveDataKey-DItjP70_.js";import"./omit-BdR0mz_q.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
