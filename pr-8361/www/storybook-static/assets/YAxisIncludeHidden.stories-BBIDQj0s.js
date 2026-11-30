import{r as f,R as e}from"./iframe-DzctL-io.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BdsbTlN6.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C_CcjPbz.js";import{C as k}from"./ComposedChart-CV_rZOAG.js";import{X as K}from"./XAxis-CtmcOFYI.js";import{L as v}from"./Legend-Cx3kZmB-.js";import{B as a}from"./Bar-oUZAt8aw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQwXoPmg.js";import"./get-CjriyByo.js";import"./Label-DBnD10yb.js";import"./Text-CLM2iP5Z.js";import"./ZIndexLayer-fXqm8S09.js";import"./index-BvpAkJXW.js";import"./index-BgCwlXEI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-khRYpj_3.js";import"./redux-toolkit.esm-Cm_VK35t.js";import"./axisSelectors-Bv8VGyNb.js";import"./diverging-foMpXXTb.js";import"./CartesianAxis-CnodBHim.js";import"./Layer-BjkMlBdU.js";import"./types-BOyOGi4v.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7uu4mDL.js";import"./index-BSgjLP64.js";import"./index-KwPuOxaG.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-Bp7cqU54.js";import"./index-BJL6DVaV.js";import"./fillDefinitions-SOwDLjci.js";import"./CartesianChart-DaGHullx.js";import"./chartDataContext-BgUXdIod.js";import"./CategoricalChart-iAiyPvwz.js";import"./Symbols-C7ujwxi8.js";import"./symbol-OEsp9Yqa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-mlR6MH0Y.js";import"./uniqBy-CC1KJNq9.js";import"./iteratee-D8FKdLVh.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Dd-j8I0z.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-n7MfmOib.js";import"./useAnimationId-CT3wDPUa.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNBdLUJk.js";import"./tooltipContext-Cf0P0G1O.js";import"./ErrorBarContext-FR7Zbupw.js";import"./activeStyles-Da3uI_4r.js";import"./SetGraphicalItem-CV8E1SeS.js";import"./getZIndexFromUnknown-BcFVGGp-.js";import"./useEffectiveDataKey-B5IlNISf.js";import"./omit-C7z-AeZl.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
