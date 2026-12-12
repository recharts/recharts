import{r as f,R as e}from"./iframe-Cl8ahVzh.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bq1BCDR5.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-wGXXZMhr.js";import{C as k}from"./ComposedChart-Sd6BEIwc.js";import{X as K}from"./XAxis-BBLH4e-N.js";import{L as v}from"./Legend-Dp4TyoM2.js";import{B as a}from"./Bar-C7SkiSPS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./Label-CWVszOgI.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D4evIT1j.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./axisSelectors-BVR3MIK4.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B6aMLmTU.js";import"./tags-1ets24TJ.js";import"./Layer-BdKtCQBN.js";import"./types-Cv2Rthn_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./RechartsWrapper-DrOP0iCy.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./Symbols-CytBByR4.js";import"./symbol-CjskKX_U.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DXlfGFQS.js";import"./Rectangle-B6LPhNlz.js";import"./useAnimationId-kw2uBcLp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./tooltipContext-C7YhiuRS.js";import"./ErrorBarContext-BCBEkvtq.js";import"./activeStyles-DP6MNN7L.js";import"./SetGraphicalItem-IxpxssEk.js";import"./getZIndexFromUnknown-yWO803oy.js";import"./useEffectiveDataKey-BBlWQMLo.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
