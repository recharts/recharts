import{r as f,R as e}from"./iframe-BwQOarCv.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BDRhKjcO.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dw5N3AN7.js";import{C as k}from"./ComposedChart-BAROonzf.js";import{X as K}from"./XAxis-CevTrBW2.js";import{L as v}from"./Legend-5a6SYzii.js";import{B as a}from"./Bar-DU6n3aeO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./Label-BgdCedIs.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./axisSelectors-B1g_DgmO.js";import"./diverging-DkR5cJLM.js";import"./CartesianAxis-CTh8HA1o.js";import"./Layer-Bfpsqvb2.js";import"./types-B8wmtQCx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-ZKGx2Be-.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./Symbols-BOmJ2-in.js";import"./symbol-D7yRlBom.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bhhtmnqm.js";import"./uniqBy-C2aaBWNz.js";import"./iteratee-CvNH5g4c.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BjsaDCbp.js";import"./Rectangle-0bmBOvUN.js";import"./useAnimationId-AEwmDJvP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./tooltipContext-Di5E7x3F.js";import"./ErrorBarContext-i5NFgtoo.js";import"./activeStyles-BHTDgQf2.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./getZIndexFromUnknown-GI6PzOOK.js";import"./useEffectiveDataKey-D-0QygB5.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./omit-DXImIiVc.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
