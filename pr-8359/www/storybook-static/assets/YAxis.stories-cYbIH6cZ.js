import{R as t}from"./iframe-CLjAZ6fH.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-DfgAQ81-.js";import{R as h}from"./zIndexSlice-B-zcw-yW.js";import{L as A}from"./LineChart-B-u9FFCV.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-GkjniEMT.js";import{X as f}from"./XAxis-CNnnXxqK.js";import{L as E}from"./Legend-C2GvWYgF.js";import{L as i}from"./Line-BRzvjsfg.js";import{T as v}from"./Tooltip-CaKlK0rE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-hyEQfTmj.js";import"./get-CjriyByo.js";import"./Label-Db8dbtGw.js";import"./Text-CDSRSkDO.js";import"./ZIndexLayer-DYI47zkC.js";import"./index-DCTUDJjN.js";import"./index-CmVLc0xa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BynoOCEv.js";import"./redux-toolkit.esm-BosKScP1.js";import"./axisSelectors-BJBbgfhX.js";import"./diverging-7VNDEr8m.js";import"./CartesianAxis-BjxDgoLD.js";import"./Layer-D0CvW4KL.js";import"./types-CIDMengU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-De7GeHhd.js";import"./index-CPw6Kwlx.js";import"./index-fvB9LblF.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-NkDS8Mka.js";import"./index-D93lACj_.js";import"./fillDefinitions-bpMWBWY7.js";import"./CartesianChart-DibSnEr6.js";import"./chartDataContext-qTZNIBBw.js";import"./CategoricalChart-PAt1mIbO.js";import"./Symbols-DfORiZT4.js";import"./symbol-II3iVwhD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C17mk9q7.js";import"./uniqBy-BLFRmsxj.js";import"./iteratee-Bg96C2dz.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-CceofLrq.js";import"./Curve-DWiklkpe.js";import"./step-DzfZol4s.js";import"./useZoomAwareAnimation-8kyr0O32.js";import"./dataEntryStyles-Czizh1w9.js";import"./ActivePoints-BBLP7XxD.js";import"./Dot-DMM8Ysk3.js";import"./activeStyles-C2VhuItL.js";import"./useAnimationId-BOcO0Pyf.js";import"./ErrorBarContext-rVmjQkE-.js";import"./SetGraphicalItem-BEAL6MxF.js";import"./ActiveShapeUtils-DUWlkVg2.js";import"./useEffectiveDataKey-OAxZIkT1.js";import"./Cross-DcnE_Xwy.js";import"./Rectangle-CD-SJwdJ.js";import"./util-Dxo8gN5i.js";import"./Sector-b-j2J4ct.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
