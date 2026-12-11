import{R as t}from"./iframe-B9x98kyL.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bu6uRj69.js";import{R as l}from"./zIndexSlice-C9Sg6RIZ.js";import{C as x}from"./ComposedChart-4c5unyDD.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CBvx2S-I.js";import{L as a}from"./Line-D3RTOBR6.js";import{X as c}from"./XAxis-5jH3OitH.js";import{T as g}from"./Tooltip-D_mouqQ-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BtYbnG7z.js";import"./get-DkFe6FfX.js";import"./Label-C0E0SyCP.js";import"./Text-ChZFacHW.js";import"./ZIndexLayer-B3kcx2fw.js";import"./index-DWxNT4rm.js";import"./index-DQJJZw9v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CnZYiLEJ.js";import"./redux-toolkit.esm-DvZd1xfT.js";import"./axisSelectors-2ZDkEPaY.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-zbfi4IIV.js";import"./tags-1ets24TJ.js";import"./Layer-BziRfAE6.js";import"./types-CGWWmsr6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-gzfTiBsi.js";import"./index-CGmLsEBA.js";import"./index-BuKkro4N.js";import"./RechartsWrapper-DWtqnRJ2.js";import"./index-D83kaZO4.js";import"./fillDefinitions-B5uzyCsA.js";import"./CartesianChart-BEzGjUgi.js";import"./chartDataContext-qlW3vvXs.js";import"./CategoricalChart-TGSsvZ0G.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DLjv2mDm.js";import"./Rectangle-D3ShJNR4.js";import"./useAnimationId-zUFXxFqW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BTBlecMw.js";import"./tooltipContext-DUYAUw5B.js";import"./ErrorBarContext-CquevCrp.js";import"./activeStyles-I2iwW0q9.js";import"./SetGraphicalItem-BZ8p_Cpj.js";import"./getZIndexFromUnknown-DQHF2XvL.js";import"./useEffectiveDataKey-0mySRWHN.js";import"./getRadiusAndStrokeWidthFromDot-Y5i7jvMp.js";import"./Curve-B1xfaxZq.js";import"./step-BB4Dnb2P.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CtN9Y23S.js";import"./Dot-BEN0VgEd.js";import"./Symbols-DQtjnrZe.js";import"./symbol-a0Y6Qwbl.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dl5RlIYG.js";import"./Sector-Bd1Y7IPW.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
