import{r as f,R as e}from"./iframe-w9uUcoNk.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-3Bp_p2j-.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-UMGhMU1y.js";import{C as k}from"./ComposedChart-DYvrn4-x.js";import{X as K}from"./XAxis-DrqBYEFb.js";import{L as v}from"./Legend-B4GKeMKZ.js";import{B as a}from"./Bar-DxOPY8Ru.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./Label-OnY-iEki.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CCbDytFC.js";import"./redux-toolkit.esm--0GDSADe.js";import"./axisSelectors-CrWcjGnA.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-i5K-rFLi.js";import"./tags-1ets24TJ.js";import"./Layer-CWCH9YSe.js";import"./types-5fzqhFQ4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./RechartsWrapper-I8DBOn1k.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./Symbols-05L-YrEg.js";import"./symbol-D3_668z4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-maROXGfp.js";import"./Rectangle-4itR3b8w.js";import"./useAnimationId-AW786eAu.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./tooltipContext-B0PWyFdh.js";import"./ErrorBarContext-DxvRMKO7.js";import"./activeStyles-DyUPmDkI.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./getZIndexFromUnknown-FJI_D0ja.js";import"./useEffectiveDataKey-UdvR7d2R.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
