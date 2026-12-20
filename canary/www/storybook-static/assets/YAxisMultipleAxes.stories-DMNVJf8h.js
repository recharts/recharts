import{R as t}from"./iframe-C4D6umSF.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bl_AS_p_.js";import{R as l}from"./zIndexSlice-Dpj3K3HG.js";import{C as x}from"./ComposedChart-BBSBY0Pu.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BMAwkkLT.js";import{L as a}from"./Line-CpT77Ry1.js";import{X as c}from"./XAxis-MPWl1vSQ.js";import{T as g}from"./Tooltip-Bvj8zpd0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-cIEmhIQb.js";import"./get-DkFe6FfX.js";import"./Label-B1xJ3MOM.js";import"./Text-nm5T_-yg.js";import"./ZIndexLayer-i9bkRWfC.js";import"./index-CYoiTywk.js";import"./index-C7EuyErn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_sGPMHw3.js";import"./redux-toolkit.esm-CqWKusGE.js";import"./axisSelectors-Bam__OHV.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BXLBBvab.js";import"./tags-1ets24TJ.js";import"./Layer-ByaqoHUO.js";import"./types-CuJ7im-L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CSnBOxk2.js";import"./index-DvJhDwDo.js";import"./index-UDZfCN6h.js";import"./RechartsWrapper-B1obIGPp.js";import"./index-B9uxeUv0.js";import"./fillDefinitions-WqcpO2TD.js";import"./CartesianChart-Cksh85bV.js";import"./chartDataContext-CcnnyqKA.js";import"./CategoricalChart-DpcllboN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-YJ6Zm2kX.js";import"./Rectangle-Vdf1HexM.js";import"./useAnimationId-ldqBvHFm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bc6lPwbf.js";import"./tooltipContext-BBDTPibe.js";import"./ErrorBarContext-DRq3ujak.js";import"./activeStyles-XiuUxhqZ.js";import"./SetGraphicalItem-BRkUZ6Tq.js";import"./getZIndexFromUnknown--f6u5DUO.js";import"./useEffectiveDataKey-4x01fZIe.js";import"./getMaxDotSize-BAbAHVJ4.js";import"./Curve-C8c2hDC9.js";import"./step-BKAWmPiv.js";import"./path-BBMZd4YL.js";import"./ActivePoints-1X1RxCuB.js";import"./Dot-K4AkKLkW.js";import"./Symbols-CfKfHV_f.js";import"./symbol-BWlGUZZ5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B-rI4eUF.js";import"./Sector-ByaywHJC.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
