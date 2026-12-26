import{r as f,R as e}from"./iframe-B1GEy8LO.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B34_6Dfy.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DMs_egzU.js";import{C as k}from"./ComposedChart-CdAHLb8-.js";import{X as K}from"./XAxis-Cr0NE0-I.js";import{L as v}from"./Legend-ewBCHfa4.js";import{B as a}from"./Bar-8OmGqZ0M.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHJYzkYC.js";import"./get-DkFe6FfX.js";import"./Label-DDIn_x__.js";import"./Text-pZEe5Gvt.js";import"./ZIndexLayer-DDDX7Xyh.js";import"./index-DG29mQpB.js";import"./index-C-wc5kZe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BXobOe4k.js";import"./redux-toolkit.esm-D5zmdqBX.js";import"./axisSelectors-CwJ2V8Lg.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BBZrv-MR.js";import"./tags-1ets24TJ.js";import"./Layer-B_6w2QdE.js";import"./types-Bf7_w6vB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-pc9PGHSK.js";import"./index-BG9IN9RN.js";import"./index-C1XdGmB1.js";import"./RechartsWrapper-GvrVyg8T.js";import"./index-DhPJic6S.js";import"./fillDefinitions-BS8yEFRs.js";import"./CartesianChart-lMt2xerB.js";import"./chartDataContext-B5cGRl9E.js";import"./CategoricalChart-CuB5bLZy.js";import"./Symbols-D0PCVm2V.js";import"./symbol-Bl5Pdrm_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-NX5WLjqA.js";import"./Rectangle-BqfaFqCD.js";import"./useAnimationId-BOz-ec0D.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B2qmIpii.js";import"./tooltipContext-CnBNZKS2.js";import"./ErrorBarContext-B_Wy78u-.js";import"./activeStyles-DiZ59SwP.js";import"./SetGraphicalItem-DeB2VrGf.js";import"./getZIndexFromUnknown-Cz4dVZvY.js";import"./useEffectiveDataKey-BlgKINjO.js";import"./zoomAnimationRegistry-CvSJ8A2c.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
