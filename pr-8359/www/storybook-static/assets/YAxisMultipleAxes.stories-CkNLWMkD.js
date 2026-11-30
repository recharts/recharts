import{R as t}from"./iframe-CLjAZ6fH.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DfgAQ81-.js";import{R as l}from"./zIndexSlice-B-zcw-yW.js";import{C as x}from"./ComposedChart-DBtLqul2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BmL2Y0eD.js";import{L as a}from"./Line-BRzvjsfg.js";import{X as c}from"./XAxis-CNnnXxqK.js";import{T as g}from"./Tooltip-CaKlK0rE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-hyEQfTmj.js";import"./get-CjriyByo.js";import"./Label-Db8dbtGw.js";import"./Text-CDSRSkDO.js";import"./ZIndexLayer-DYI47zkC.js";import"./index-DCTUDJjN.js";import"./index-CmVLc0xa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BynoOCEv.js";import"./redux-toolkit.esm-BosKScP1.js";import"./axisSelectors-BJBbgfhX.js";import"./diverging-7VNDEr8m.js";import"./CartesianAxis-BjxDgoLD.js";import"./Layer-D0CvW4KL.js";import"./types-CIDMengU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-De7GeHhd.js";import"./index-CPw6Kwlx.js";import"./index-fvB9LblF.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-NkDS8Mka.js";import"./index-D93lACj_.js";import"./fillDefinitions-bpMWBWY7.js";import"./CartesianChart-DibSnEr6.js";import"./chartDataContext-qTZNIBBw.js";import"./CategoricalChart-PAt1mIbO.js";import"./dataEntryStyles-Czizh1w9.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CD-SJwdJ.js";import"./useAnimationId-BOcO0Pyf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DUWlkVg2.js";import"./tooltipContext-B8QD-eB7.js";import"./ErrorBarContext-rVmjQkE-.js";import"./activeStyles-C2VhuItL.js";import"./SetGraphicalItem-BEAL6MxF.js";import"./getZIndexFromUnknown-BlFWu4PQ.js";import"./useEffectiveDataKey-OAxZIkT1.js";import"./useZoomAwareAnimation-8kyr0O32.js";import"./omit-Bvh5zO_F.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-CceofLrq.js";import"./Curve-DWiklkpe.js";import"./step-DzfZol4s.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BBLP7XxD.js";import"./Dot-DMM8Ysk3.js";import"./Symbols-DfORiZT4.js";import"./symbol-II3iVwhD.js";import"./getUniqPayload-C17mk9q7.js";import"./uniqBy-BLFRmsxj.js";import"./iteratee-Bg96C2dz.js";import"./Cross-DcnE_Xwy.js";import"./Sector-b-j2J4ct.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
