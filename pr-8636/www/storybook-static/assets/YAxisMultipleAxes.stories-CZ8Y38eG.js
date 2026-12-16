import{R as t}from"./iframe-Dsf4R1hi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D8Vg1jik.js";import{R as l}from"./zIndexSlice-a35ZYKWU.js";import{C as x}from"./ComposedChart-CP-V0_Rj.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Do7kwSpD.js";import{L as a}from"./Line-aLy8xqDJ.js";import{X as c}from"./XAxis-GFcVOwYA.js";import{T as g}from"./Tooltip-BhRmCmEe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./Label-C__drpTz.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./axisSelectors-B4NF4FwL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-WlR_Etmx.js";import"./tags-1ets24TJ.js";import"./Layer-Dn7bSIgO.js";import"./types-strryqAR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-Bn0oCcIa.js";import"./index-JMu7Zzfv.js";import"./RechartsWrapper-BSmF3N5n.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-5361uwQc.js";import"./Rectangle-D9GWBJpK.js";import"./useAnimationId-cXl8wPCF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./tooltipContext-CZW5IxQT.js";import"./ErrorBarContext-DRldiGGC.js";import"./activeStyles-CZGcldC2.js";import"./SetGraphicalItem-C32F-IcU.js";import"./getZIndexFromUnknown-C-p84AGA.js";import"./useEffectiveDataKey-BUYvxRNY.js";import"./getMaxDotSize-DDTu7hRd.js";import"./Curve-BLFEmlu-.js";import"./step-mbvGwLwX.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Ce9oseyZ.js";import"./Dot-VAyyb7EV.js";import"./Symbols-9U-snZh5.js";import"./symbol-DVIr4Ff8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DwTxnmwH.js";import"./Sector-rGX9CXj5.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
