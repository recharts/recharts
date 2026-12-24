import{r as f,R as e}from"./iframe-B-4lIUrX.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ByGHuqL9.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-M3abd5QA.js";import{C as k}from"./ComposedChart-Cm2T4QlM.js";import{X as K}from"./XAxis-DlOj5n5D.js";import{L as v}from"./Legend-DXX0rrv4.js";import{B as a}from"./Bar-DdrfB6ff.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6xMyq9DV.js";import"./get-DkFe6FfX.js";import"./Label-_bk5rHho.js";import"./Text-CpGl_oOM.js";import"./ZIndexLayer-CnoJRpAl.js";import"./index-D5lg4aPn.js";import"./index-DDweXulz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BGXI3EQU.js";import"./redux-toolkit.esm-Dd4fRZRk.js";import"./axisSelectors-CfC0eKom.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B43_A_rf.js";import"./tags-1ets24TJ.js";import"./Layer-0PaCePYi.js";import"./types-C6eHMWrO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DHoG2SEW.js";import"./index-DMQkhi2g.js";import"./index-Ds9bTVCl.js";import"./RechartsWrapper-C6bUg9Wi.js";import"./index--0jv5TQJ.js";import"./fillDefinitions-Ba8Eezka.js";import"./CartesianChart-Boc3hsoe.js";import"./chartDataContext-BiBaMssL.js";import"./CategoricalChart-Bi2IhGDQ.js";import"./Symbols-ruvq7Dd4.js";import"./symbol-C2nsMsV3.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-z7w60sx5.js";import"./Rectangle-DMracUUN.js";import"./useAnimationId-C_ZVV1jx.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DVoMolNB.js";import"./tooltipContext-c-kRgnhA.js";import"./ErrorBarContext-DAGpRBB3.js";import"./activeStyles-CYHXuh49.js";import"./SetGraphicalItem-BzDkjmK2.js";import"./getZIndexFromUnknown-iSMOczKY.js";import"./useEffectiveDataKey-bOGLaZ_Q.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
