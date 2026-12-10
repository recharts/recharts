import{r as f,R as e}from"./iframe-CYqf7mCk.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BNYU8MkS.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DqONaDym.js";import{C as k}from"./ComposedChart-MpmNekd7.js";import{X as K}from"./XAxis-D4F6ARWt.js";import{L as v}from"./Legend-FfriPLWC.js";import{B as a}from"./Bar-D7hw51a_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLe8w6bx.js";import"./get-DkFe6FfX.js";import"./Label-DE37C7u-.js";import"./Text-D__sUIgm.js";import"./ZIndexLayer-hE2UqFuc.js";import"./index-D_Udw7MK.js";import"./index-kH8Oy67M.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8joaj0_.js";import"./redux-toolkit.esm-DwDObLqs.js";import"./axisSelectors-0MzsLcU0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CJUyJrQZ.js";import"./tags-1ets24TJ.js";import"./Layer-Co0QsTXH.js";import"./types-DLpWs_5n.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CfSrApxA.js";import"./index-sfxRkdBj.js";import"./index-BMCYX_3W.js";import"./RechartsWrapper-MrhJX1tl.js";import"./index-DFnI_Eur.js";import"./fillDefinitions-CKd4-b3h.js";import"./CartesianChart-BnS7_Psl.js";import"./chartDataContext-Deqk0ZmC.js";import"./CategoricalChart-BF2mjcXC.js";import"./Symbols-RjR-7sAH.js";import"./symbol-Begw4ikV.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C2j3c6JQ.js";import"./Rectangle-z1ndl9OZ.js";import"./useAnimationId-rGhL81YG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B9hUjzBn.js";import"./tooltipContext-DeAyk5qg.js";import"./ErrorBarContext-DUdGpw6Q.js";import"./activeStyles-DQlaU700.js";import"./SetGraphicalItem-D2tte9xz.js";import"./getZIndexFromUnknown-7E1D5mvx.js";import"./useEffectiveDataKey-DiTs3qOn.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
