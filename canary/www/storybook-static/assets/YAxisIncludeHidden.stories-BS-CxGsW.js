import{r as f,R as e}from"./iframe-BWxgDquU.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Dm3JKWpr.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D65TrB-z.js";import{C as k}from"./ComposedChart-BMHb3ok6.js";import{X as K}from"./XAxis-CkOPUB0r.js";import{L as v}from"./Legend-D9cMu_EP.js";import{B as a}from"./Bar-DiV6GnVr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1yE002U.js";import"./get-DkFe6FfX.js";import"./Label-DTaBbQws.js";import"./Text-D-gBizvA.js";import"./ZIndexLayer-CclaEQAp.js";import"./index-DSv_Hznu.js";import"./index-CygqkNHA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CLqmoOE_.js";import"./redux-toolkit.esm-DVYwXG4g.js";import"./axisSelectors-C2zUtcIw.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DdU_C8_e.js";import"./tags-1ets24TJ.js";import"./Layer-DRCBnH0c.js";import"./types-Brg_LDb3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BNw9uIed.js";import"./index-nQLRJi3q.js";import"./index-CTMPsocT.js";import"./RechartsWrapper-CZe1xViF.js";import"./index-BJ9LTEem.js";import"./fillDefinitions-CydY9E-J.js";import"./CartesianChart-CnynPRWJ.js";import"./chartDataContext-r2uX4kMT.js";import"./CategoricalChart-fz0JSKQc.js";import"./Symbols-j1Wh1IE9.js";import"./symbol-BBvqZDkm.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Co_VzMGe.js";import"./Rectangle-DRRqgAHY.js";import"./useAnimationId-CVFmVX72.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DHV33kPA.js";import"./tooltipContext-By1MCXHB.js";import"./ErrorBarContext-8m__dB4S.js";import"./activeStyles-H1-HBSo5.js";import"./SetGraphicalItem-tE-reWPp.js";import"./getZIndexFromUnknown-BhDiBEW5.js";import"./useEffectiveDataKey-CeBJcU-3.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
