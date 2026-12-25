import{r as f,R as e}from"./iframe-C0RgW427.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-zVZFXc0c.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CDxFT96B.js";import{C as k}from"./ComposedChart-Cd7Gy0-5.js";import{X as K}from"./XAxis-HeWl-utb.js";import{L as v}from"./Legend-BWvsa8X_.js";import{B as a}from"./Bar-cMKiz-iy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./Label-q7zZakHd.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./axisSelectors-BPs_fBGM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DODlcWXy.js";import"./tags-1ets24TJ.js";import"./Layer-CMaqN6uA.js";import"./types-2epqA8Gf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-CaHZ8VSp.js";import"./index-DtWG8i4l.js";import"./RechartsWrapper-_XGaZafQ.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./Symbols-DXIUVT2i.js";import"./symbol-CemGHbzk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFlupJa-.js";import"./Rectangle-F67WZ61e.js";import"./useAnimationId-BXEBwY9z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CB2Yi_0P.js";import"./tooltipContext-CN4S3CJW.js";import"./ErrorBarContext-90NCsIn-.js";import"./activeStyles-DtBJDYEF.js";import"./SetGraphicalItem-DilKp3fX.js";import"./getZIndexFromUnknown-DENmHUCL.js";import"./useEffectiveDataKey-6UU6eLtC.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
