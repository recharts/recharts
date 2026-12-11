import{r as f,R as e}from"./iframe-DEGog6Sy.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B_MoLsU1.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BZNesHFe.js";import{C as k}from"./ComposedChart-CRzQAw6w.js";import{X as K}from"./XAxis-DEEw2aip.js";import{L as v}from"./Legend-DXu_VjiY.js";import{B as a}from"./Bar-0lugdMdH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ChWqVELY.js";import"./get-DkFe6FfX.js";import"./Label-BfBjz84R.js";import"./Text-737nv4RA.js";import"./ZIndexLayer-8MyzGMBM.js";import"./index-uphHZ_U5.js";import"./index-DuxwfOOd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BmGXggnm.js";import"./redux-toolkit.esm-Be1J_UOq.js";import"./axisSelectors-DSP5KzFc.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bk862-gQ.js";import"./tags-1ets24TJ.js";import"./Layer-YZgL1PQ9.js";import"./types-Cd2ftf34.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-MotRMQqI.js";import"./index-BukAoiK1.js";import"./index-Czy1idlt.js";import"./RechartsWrapper-DTYbUwup.js";import"./index-BAgYckhG.js";import"./fillDefinitions-Dt6wS0Y5.js";import"./CartesianChart-CWI-lp9e.js";import"./chartDataContext-Bzi1Edfp.js";import"./CategoricalChart-BO73n96D.js";import"./Symbols-8seA2ZHm.js";import"./symbol-BRfCX2-e.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C2F8TMIn.js";import"./Rectangle-DypIp7pB.js";import"./useAnimationId-DKBReZBE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-2Nk5vnOI.js";import"./tooltipContext-lGwHXJzD.js";import"./ErrorBarContext-DsO-BB9L.js";import"./activeStyles-BTR3bmBv.js";import"./SetGraphicalItem-5R4GfY1z.js";import"./getZIndexFromUnknown-B5uvcp8r.js";import"./useEffectiveDataKey-BTBWDJNP.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
