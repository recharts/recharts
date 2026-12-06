import{R as t}from"./iframe-Cj0Sfzfp.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-DkKsfIHG.js";import{R as h}from"./zIndexSlice-L2Gg6a5O.js";import{L as A}from"./LineChart-C5BSWSYo.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-CwG63p6p.js";import{X as f}from"./XAxis-ybxxusJj.js";import{L as E}from"./Legend-hngUQxW4.js";import{L as i}from"./Line-CxkHIwyV.js";import{T as v}from"./Tooltip-tAb4y1eF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./Label-CYK0pNTO.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_aKU8efK.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./axisSelectors-BQpPxuA3.js";import"./diverging-CnBcGPCa.js";import"./CartesianAxis-D6zlkVPY.js";import"./Layer--iYCqVGs.js";import"./types-BTOK3bfD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BdnjrGGe.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./Symbols-DcNMTVeT.js";import"./symbol-BVF0I8-X.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C1U1qkTJ.js";import"./uniqBy-DV8lR_pQ.js";import"./iteratee-BEQ2LsCH.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-D-eKGj3x.js";import"./Curve-BeKLDF0k.js";import"./step-DIQVUG3R.js";import"./useZoomAwareAnimation-BQ_9y47O.js";import"./dataEntryStyles-BBKKcPlg.js";import"./ActivePoints-BwbmO3RC.js";import"./Dot-CVZYOwfS.js";import"./activeStyles-BLANvGGQ.js";import"./useAnimationId-D_FMIVt6.js";import"./ErrorBarContext-CloZ3i_W.js";import"./SetGraphicalItem-CATKpuH1.js";import"./ActiveShapeUtils-BUTMKzIr.js";import"./useEffectiveDataKey-DS4tUgTy.js";import"./Cross-BqO9epuk.js";import"./Rectangle-BDQjPMQO.js";import"./util-Dxo8gN5i.js";import"./Sector-7spvzJI9.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
