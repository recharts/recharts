import{r as f,R as e}from"./iframe-BTWM0r_p.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CwPevhjH.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-FSdM67Ux.js";import{C as k}from"./ComposedChart-mcYjLOXN.js";import{X as K}from"./XAxis-Bf4ynbJR.js";import{L as v}from"./Legend-zeKfLBS_.js";import{B as a}from"./Bar-BPR8pOaQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DJ4tBTvo.js";import"./get-DkFe6FfX.js";import"./Label-hpJXxN3O.js";import"./Text-BGRKIhZS.js";import"./ZIndexLayer-B0NLziHC.js";import"./index-C2S4w8Fo.js";import"./index-DUGvZHlg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-wgyznfuR.js";import"./redux-toolkit.esm-x2YliAKT.js";import"./axisSelectors-CFNlounj.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-rfD6HB5a.js";import"./tags-1ets24TJ.js";import"./Layer-BiarzgQN.js";import"./types-DgKGlQQU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-sDHLpR70.js";import"./index-uPU_PezM.js";import"./index-TGLGKr_s.js";import"./RechartsWrapper-CeZjsZoE.js";import"./index-CN9S2EXu.js";import"./fillDefinitions-D0F6uwJH.js";import"./CartesianChart-B2arQoUs.js";import"./chartDataContext-QCP4ZWYq.js";import"./CategoricalChart-DPszxidx.js";import"./Symbols-5C7_4E5H.js";import"./symbol-C9BRjl__.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-VIjggxo6.js";import"./Rectangle-DtOUvYLw.js";import"./useAnimationId-DZ5LZHI_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CF3mgZmu.js";import"./tooltipContext-Cvu2H7ho.js";import"./ErrorBarContext-xtoUtmal.js";import"./activeStyles-D4GeFPsi.js";import"./SetGraphicalItem-YpwPTPQ8.js";import"./getZIndexFromUnknown-cAt2dyPm.js";import"./useEffectiveDataKey-BZSZ9s_y.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
