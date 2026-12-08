import{R as t}from"./iframe-raGBzh-L.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DfkVrK7k.js";import{R as l}from"./zIndexSlice-C0oaDPL-.js";import{C as x}from"./ComposedChart-C_idlUrj.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DTmiITXQ.js";import{L as a}from"./Line-CFrvKqRb.js";import{X as c}from"./XAxis-BZFED1oo.js";import{T as g}from"./Tooltip-CpiN5JVd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./Label-DVeepFzi.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./axisSelectors-DgwfZSvj.js";import"./diverging-S8zE0voS.js";import"./CartesianAxis-0gY6JpUI.js";import"./Layer-B6WQLcpY.js";import"./types-H3-f9occ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./RechartsWrapper-BfN99Ne3.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./dataEntryStyles-pRq4IkFK.js";import"./Rectangle-CpwWo2Br.js";import"./useAnimationId-CTAeaSkg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./tooltipContext-ChkVneNk.js";import"./ErrorBarContext-BskVPR9k.js";import"./activeStyles-BQ2lf2EC.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./getZIndexFromUnknown-CfFNHHeh.js";import"./useEffectiveDataKey-CXEZsUzz.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./omit-B7C-UY9q.js";import"./isArguments-Mejp5OHE.js";import"./getRadiusAndStrokeWidthFromDot-Bnb579Vd.js";import"./Curve-5UjMjcEZ.js";import"./step-B4sZsFry.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BFSefFwb.js";import"./Dot-C2hWz1hi.js";import"./Symbols-D7kgcaqk.js";import"./symbol-C0j4LRFR.js";import"./getUniqPayload-2gi9EDjI.js";import"./uniqBy-DENVXMl1.js";import"./iteratee-t89SGzvU.js";import"./Cross-B9PgMH1a.js";import"./Sector-AhVUNzAw.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
