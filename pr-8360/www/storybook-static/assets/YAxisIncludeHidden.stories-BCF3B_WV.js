import{r as f,R as e}from"./iframe-C2-Lx8ko.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-c2CieNiq.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cs56HYfn.js";import{C as k}from"./ComposedChart-cnyZkC-J.js";import{X as K}from"./XAxis-BqSaoAtW.js";import{L as v}from"./Legend-DTy4SbFQ.js";import{B as a}from"./Bar-qxD8ZfM-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sQieaX07.js";import"./get-CjriyByo.js";import"./Label-BTc3_6lN.js";import"./Text-G3lievnl.js";import"./ZIndexLayer-2QxLUTcE.js";import"./index-BipzMehX.js";import"./index-ulsjqbtY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-WBuKtnbw.js";import"./redux-toolkit.esm-Bc5MAE-2.js";import"./axisSelectors-CfPNsV3J.js";import"./diverging-Civ1jxDW.js";import"./CartesianAxis-DiGqGuC3.js";import"./Layer-DP-Bkfcq.js";import"./types-CH6u5SkL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BgvKdJoL.js";import"./index-BVQxqir8.js";import"./index-CNYKzeuz.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CoMA8JzY.js";import"./index-4S5krY8b.js";import"./fillDefinitions-ZrLaWAi1.js";import"./CartesianChart-CtiFKSR2.js";import"./chartDataContext-DOIsUDkG.js";import"./CategoricalChart-C07jsRvD.js";import"./Symbols-y-zi6y42.js";import"./symbol-CR2JSFRK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BPNo0_GM.js";import"./uniqBy-BRlqfEFd.js";import"./iteratee-Ddqt4E5D.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-CLYvOTtX.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BTRIShx9.js";import"./useAnimationId-DO1JSI5-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D2yr2MmE.js";import"./tooltipContext-7Fv3mxg4.js";import"./ErrorBarContext-lxrtVPCL.js";import"./activeStyles-BS5qbdQg.js";import"./SetGraphicalItem-3rULPV0F.js";import"./getZIndexFromUnknown-k6I2JTgz.js";import"./useEffectiveDataKey-5plEEUpQ.js";import"./omit-BS68AHLV.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
