import{r as f,R as e}from"./iframe-DZpUwiiX.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bv-cLVIx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D1G5U0YB.js";import{C as k}from"./ComposedChart-BlUxbuo8.js";import{X as K}from"./XAxis-C6oEuGzD.js";import{L as v}from"./Legend-DYFJeFtX.js";import{B as a}from"./Bar-C4Le6Q6A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DaQvfI7T.js";import"./get-DkFe6FfX.js";import"./Label-AYUpel7D.js";import"./Text-B5LsehR4.js";import"./ZIndexLayer-DQzrqEWj.js";import"./index-Dr59-aMA.js";import"./index-eXjGUTLU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BJ6iZzvp.js";import"./redux-toolkit.esm-Bz0_Uik0.js";import"./axisSelectors-yo20hM47.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bpbkunph.js";import"./tags-1ets24TJ.js";import"./Layer-Bgie4YUn.js";import"./types-C7qjYxtV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-6ZGSAN2A.js";import"./index-Bo3RxlIq.js";import"./index-CTV91YrD.js";import"./RechartsWrapper-x8LUKMX3.js";import"./index-DBXLh1jY.js";import"./fillDefinitions-RoO6JduD.js";import"./CartesianChart-DImwJWCK.js";import"./chartDataContext-CkX02b1m.js";import"./CategoricalChart-CC7E9wEI.js";import"./Symbols-NZZXHEhX.js";import"./symbol-BgDJD8pa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B3H5AzkQ.js";import"./Rectangle-CwjmP43s.js";import"./useAnimationId-B0JER8pU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DHKXIA4d.js";import"./tooltipContext-DgHYfRFF.js";import"./ErrorBarContext-D-Z4Yiti.js";import"./activeStyles-qRNo8i_L.js";import"./SetGraphicalItem-neWahidy.js";import"./getZIndexFromUnknown-BYTEdOIN.js";import"./useEffectiveDataKey-BJ09KQLU.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
